import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

function getScoreData(score) {
  if (score >= 80) return { color: "#22c55e", bg: "#052e16", label: "Excellent", emoji: "🔥" };
  if (score >= 60) return { color: "#eab308", bg: "#422006", label: "Good", emoji: "👍" };
  if (score >= 40) return { color: "#f97316", bg: "#431407", label: "Needs Work", emoji: "⚠️" };
  return { color: "#ef4444", bg: "#450a0a", label: "Poor", emoji: "💀" };
}

export default function ScoreCircle({ score }) {
  const data = getScoreData(score);

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="relative">
        {/* Outer glow ring */}
        <div
          className="absolute -inset-3 rounded-full opacity-20 blur-xl"
          style={{ background: data.color }}
        />
        <div className="relative w-48 h-48">
          <CircularProgressbar
            value={score}
            text={`${score}`}
            strokeWidth={6}
            styles={buildStyles({
              textSize: "26px",
              textColor: "#ffffff",
              pathColor: data.color,
              trailColor: "#1a1a1a",
              pathTransitionDuration: 1.8,
            })}
          />
        </div>
      </div>
      <div className="text-center space-y-1">
        <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#555]">
          ATS Compatibility
        </p>
        <div className="flex items-center justify-center gap-2">
          <span className="text-lg">{data.emoji}</span>
          <p className="text-xl font-bold" style={{ color: data.color }}>
            {data.label}
          </p>
        </div>
      </div>
    </div>
  );
}
