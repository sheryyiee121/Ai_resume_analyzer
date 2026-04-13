import os
import json
import time
import tempfile
import pdfplumber
from google import genai
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

load_dotenv()

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

MODELS = [
    "gemini-flash-latest",
    "gemini-2.0-flash-lite",
    "gemini-2.0-flash",
]

app = FastAPI(title="AI Resume Analyzer")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def extract_text_from_pdf(file_path: str) -> str:
    text = ""
    with pdfplumber.open(file_path) as pdf:
        for page in pdf.pages:
            page_text = page.extract_text()
            if page_text:
                text += page_text + "\n"
    return text.strip()


def build_prompt(resume_text: str) -> str:
    return f"""You are an expert ATS (Applicant Tracking System) resume analyzer.
Analyze the following resume text and return a JSON object with EXACTLY this structure:

{{
  "ats_score": <number 0-100>,
  "missing_keywords": ["keyword1", "keyword2", ...],
  "strengths": ["strength1", "strength2", ...],
  "weaknesses": ["weakness1", "weakness2", ...],
  "rewrite_suggestions": [
    {{
      "original": "original bullet point text",
      "improved": "improved version of the bullet point"
    }}
  ]
}}

Scoring criteria:
- Keyword optimization (relevant industry terms, tools, technologies)
- Quantifiable achievements (numbers, percentages, metrics)
- Action verbs usage (led, built, designed, implemented, etc.)
- Clear formatting signals (section headers, consistent structure)
- Professional summary / objective presence
- Education and certifications
- Skills section completeness

Be specific and actionable in your feedback. Return ONLY valid JSON, no markdown fences.

Resume text:
\"\"\"
{resume_text}
\"\"\"
"""


def call_gemini_with_retry(prompt: str, max_retries: int = 3) -> str:
    last_error = None
    for model_name in MODELS:
        for attempt in range(max_retries):
            try:
                response = client.models.generate_content(
                    model=model_name,
                    contents=prompt,
                )
                return response.text.strip()
            except Exception as e:
                last_error = e
                error_str = str(e)
                if "429" in error_str or "RESOURCE_EXHAUSTED" in error_str:
                    wait = min(2 ** attempt * 5, 30)
                    time.sleep(wait)
                    continue
                elif "404" in error_str or "not found" in error_str.lower():
                    break
                else:
                    raise
    raise last_error


@app.post("/analyze")
async def analyze_resume(file: UploadFile = File(...)):
    if not file.filename.lower().endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are accepted.")

    try:
        with tempfile.NamedTemporaryFile(delete=False, suffix=".pdf") as tmp:
            content = await file.read()
            tmp.write(content)
            tmp_path = tmp.name

        resume_text = extract_text_from_pdf(tmp_path)
        os.unlink(tmp_path)

        if not resume_text:
            raise HTTPException(
                status_code=400,
                detail="Could not extract text from PDF. The file might be image-based or empty.",
            )

        prompt = build_prompt(resume_text)
        raw = call_gemini_with_retry(prompt)

        if raw.startswith("```"):
            raw = raw.split("\n", 1)[1]
            raw = raw.rsplit("```", 1)[0]

        result = json.loads(raw)

        result.setdefault("ats_score", 0)
        result.setdefault("missing_keywords", [])
        result.setdefault("strengths", [])
        result.setdefault("weaknesses", [])
        result.setdefault("rewrite_suggestions", [])

        return result

    except json.JSONDecodeError:
        raise HTTPException(
            status_code=500,
            detail="AI returned an invalid response. Please try again.",
        )
    except HTTPException:
        raise
    except Exception as e:
        error_msg = str(e)
        if "429" in error_msg or "RESOURCE_EXHAUSTED" in error_msg:
            raise HTTPException(
                status_code=429,
                detail="API rate limit reached. Please wait 1-2 minutes and try again, or use a new API key from https://aistudio.google.com/apikey",
            )
        raise HTTPException(status_code=500, detail=error_msg)


@app.get("/health")
async def health_check():
    return {"status": "ok"}
