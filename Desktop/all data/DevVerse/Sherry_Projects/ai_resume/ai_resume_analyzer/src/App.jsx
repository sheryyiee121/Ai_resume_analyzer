import { useState } from "react";
import axios from "axios";
import UploadZone from "./components/UploadZone";
import ScoreCircle from "./components/ScoreCircle";
import ResultCard from "./components/ResultCard";

const API_URL = "http://localhost:8000";

export default function App() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFileSelect = (selectedFile) => {
    setFile(selectedFile);
    setError(null);
    setResult(null);
  };

  const handleAnalyze = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);
    setResult(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await axios.post(`${API_URL}/analyze`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setResult(response.data);
    } catch (err) {
      const status = err.response?.status;
      const detail = err.response?.data?.detail;
      if (status === 429) {
        setError("API rate limit reached. Wait 1-2 minutes and try again, or generate a new free API key at aistudio.google.com/apikey");
      } else {
        setError(detail || "Failed to analyze resume. Make sure the backend server is running.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] relative overflow-hidden">
      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-red-500/[0.03] rounded-full blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-red-600/[0.02] rounded-full blur-[120px]" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Nav bar */}
        <nav className="max-w-5xl w-full mx-auto px-4 sm:px-6 flex items-center justify-between py-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-red-600 flex items-center justify-center shadow-[0_4px_20px_-4px_#dc2626]">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <span className="text-lg font-bold text-white tracking-tight">
              Resume<span className="text-red-500">AI</span>
            </span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#111] border border-[#222] text-[10px] font-mono text-[#555] uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            Gemini 1.5 Flash
          </div>
        </nav>

        {/* Centered content wrapper */}
        <div className={`flex-1 flex flex-col items-center ${!result ? 'justify-center' : ''} w-full max-w-5xl mx-auto px-4 sm:px-6`}>

        {/* Header */}
        <header className="text-center mb-12 animate-fade-up w-full">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/5 border border-red-500/10 text-red-400 text-[11px] font-semibold tracking-[0.15em] uppercase mb-8">
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            AI-Powered Resume Analysis
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[1.1]">
            <span className="text-white">Make your</span>
            <br />
            <span className="bg-gradient-to-r from-red-500 via-red-400 to-red-600 bg-clip-text text-transparent">
              resume stand out
            </span>
          </h1>

          <p className="mt-6 text-[#666] text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            Upload your resume and get instant AI analysis — ATS score, missing keywords,
            strengths, weaknesses, and rewrite suggestions.
          </p>
        </header>

        {/* Upload Section */}
        {!result && (
          <div className="w-full max-w-2xl animate-fade-up-delay-1">
            <UploadZone onFileSelect={handleFileSelect} isLoading={loading} />

            {/* File preview */}
            {file && (
              <div className="mt-5 flex items-center justify-between bg-[#111] border border-[#1e1e1e] rounded-2xl px-5 py-4 animate-fade-up">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/10 flex items-center justify-center shrink-0">
                    <svg className="w-6 h-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white truncate">{file.name}</p>
                    <p className="text-xs text-[#555] font-mono mt-0.5">
                      {(file.size / 1024).toFixed(1)} KB · PDF
                    </p>
                  </div>
                </div>
                <button
                  onClick={handleReset}
                  className="w-9 h-9 rounded-xl bg-[#1a1a1a] hover:bg-red-500/10 flex items-center justify-center transition-all duration-200 group/close"
                >
                  <svg className="w-4 h-4 text-[#555] group-hover/close:text-red-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            )}

            {/* Error message */}
            {error && (
              <div className="mt-5 bg-red-500/5 border border-red-500/15 rounded-2xl px-5 py-4 flex items-start gap-3 animate-fade-up">
                <div className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center shrink-0 mt-0.5">
                  <svg className="w-4 h-4 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-sm text-red-300/80 leading-relaxed pt-1">{error}</p>
              </div>
            )}

            {/* Analyze Button */}
            <button
              onClick={handleAnalyze}
              disabled={!file || loading}
              className={`
                mt-8 w-full py-5 rounded-2xl text-sm font-bold tracking-[0.1em] uppercase
                transition-all duration-500 flex items-center justify-center gap-3
                ${file && !loading
                  ? "bg-red-600 hover:bg-red-500 text-white shadow-[0_8px_40px_-8px_#dc2626] hover:shadow-[0_12px_50px_-8px_#dc2626] hover:-translate-y-0.5 active:translate-y-0 active:shadow-[0_4px_20px_-4px_#dc2626] glow-pulse"
                  : "bg-[#161616] text-[#444] cursor-not-allowed border border-[#1e1e1e]"
                }
              `}
            >
              {loading ? (
                <>
                  <div className="relative w-5 h-5">
                    <div className="absolute inset-0 rounded-full border-2 border-white/20" />
                    <div className="absolute inset-0 rounded-full border-2 border-white border-t-transparent animate-spin" />
                  </div>
                  <span>Analyzing with AI...</span>
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Analyze Resume
                </>
              )}
            </button>

            {/* Trust indicators */}
            <div className="mt-8 mb-12 flex items-center justify-center gap-6 text-[11px] text-[#444]">
              <span className="flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5 text-[#333]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                Secure upload
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5 text-[#333]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Instant results
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5 text-[#333]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                AI-powered
              </span>
            </div>
          </div>
        )}

        {/* Results Section */}
        {result && (
          <div className="w-full space-y-8 pt-8 pb-20">
            {/* Score Card */}
            <div className="animate-fade-up bg-[#111] border border-[#1e1e1e] rounded-3xl p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-center gap-10">
                {/* Score */}
                <div className="shrink-0">
                  <ScoreCircle score={result.ats_score} />
                </div>

                {/* Stats grid */}
                <div className="flex-1 w-full">
                  <h2 className="text-xl font-bold text-white mb-6 text-center md:text-left">Analysis Summary</h2>
                  <div className="grid grid-cols-2 gap-3">
                    <StatTile
                      label="Strengths"
                      count={result.strengths?.length || 0}
                      color="#22c55e"
                      icon="✓"
                    />
                    <StatTile
                      label="Weaknesses"
                      count={result.weaknesses?.length || 0}
                      color="#f59e0b"
                      icon="!"
                    />
                    <StatTile
                      label="Missing Keywords"
                      count={result.missing_keywords?.length || 0}
                      color="#ef4444"
                      icon="#"
                    />
                    <StatTile
                      label="Rewrites"
                      count={result.rewrite_suggestions?.length || 0}
                      color="#a855f7"
                      icon="✎"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Detail Cards */}
            <div className="grid gap-6 md:grid-cols-2 animate-fade-up-delay-1">
              <ResultCard type="strengths" title="Strengths" items={result.strengths} />
              <ResultCard type="weaknesses" title="Weaknesses" items={result.weaknesses} />
            </div>

            <div className="animate-fade-up-delay-2">
              <ResultCard type="keywords" title="Missing Keywords" items={result.missing_keywords} />
            </div>

            <div className="animate-fade-up-delay-3">
              <ResultCard type="rewrite" title="Rewrite Suggestions" items={result.rewrite_suggestions} />
            </div>

            {/* Analyze Another */}
            <div className="text-center pt-6 animate-fade-up-delay-3">
              <button
                onClick={handleReset}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-[#111] border border-[#222] hover:border-red-500/30 text-white text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_30px_-12px_#dc262630] group"
              >
                <svg className="w-4 h-4 text-red-500 group-hover:rotate-180 transition-transform duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Analyze Another Resume
              </button>
            </div>
          </div>
        )}

        </div>
      </div>
    </div>
  );
}

function StatTile({ label, count, color, icon }) {
  return (
    <div
      className="rounded-xl bg-[#0e0e0e] border border-[#1a1a1a] p-4 transition-all duration-200 hover:border-[#2a2a2a] group cursor-default text-center"
    >
      <span
        className="w-8 h-8 rounded-lg text-xs font-bold flex items-center justify-center mx-auto mb-2"
        style={{ background: `${color}15`, color }}
      >
        {icon}
      </span>
      <span
        className="block text-3xl font-black font-mono"
        style={{ color }}
      >
        {count}
      </span>
      <p className="text-[11px] text-[#555] font-medium uppercase tracking-wider mt-1">{label}</p>
    </div>
  );
}
