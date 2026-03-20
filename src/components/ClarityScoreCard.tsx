// ============================================================
// Clarity Score Card Component
// ============================================================

import type { ClarityScore } from "../types";

interface Props {
  score: ClarityScore;
  scoringExplanation?: string;
  previousScore?: number;
}

const scoreConfig = {
  "Very Vague":    { color: "text-red-500",    bg: "bg-red-50",    bar: "bg-red-400",    emoji: "😶‍🌫️", ring: "ring-red-200" },
  "Needs Work":    { color: "text-orange-500",  bg: "bg-orange-50",  bar: "bg-orange-400",  emoji: "🤔", ring: "ring-orange-200" },
  "Getting Clear": { color: "text-yellow-600",  bg: "bg-yellow-50",  bar: "bg-yellow-400",  emoji: "🌤️", ring: "ring-yellow-200" },
  "Clear":         { color: "text-blue-600",    bg: "bg-blue-50",    bar: "bg-blue-500",    emoji: "✅", ring: "ring-blue-200" },
  "Crystal Clear": { color: "text-emerald-600", bg: "bg-emerald-50", bar: "bg-emerald-500", emoji: "💎", ring: "ring-emerald-200" },
} as const;

const breakdownItems = [
  { key: "goalScore",         label: "Goal Definition",       max: 25, icon: "🎯" },
  { key: "stepsScore",        label: "Execution Steps",       max: 25, icon: "🔢" },
  { key: "timelineScore",     label: "Timeline Presence",     max: 25, icon: "⏱️" },
  { key: "completenessScore", label: "Overall Completeness",  max: 25, icon: "📋" },
] as const;

export default function ClarityScoreCard({ score, scoringExplanation, previousScore }: Props) {
  const cfg = scoreConfig[score.label];
  const pct = score.total;
  const circumference = 2 * Math.PI * 54;
  const dashOffset = circumference - (pct / 100) * circumference;

  return (
    <div className={`rounded-2xl border-2 ring-4 ${cfg.ring} ${cfg.bg} p-6 shadow-sm`}>
      <div className="flex items-center gap-2 mb-5">
        <span className="text-xl">📊</span>
        <h2 className="text-lg font-bold text-gray-800">Clarity Score</h2>
        {previousScore !== undefined && previousScore !== score.total && (
          <span className={`ml-auto text-sm font-semibold px-2 py-0.5 rounded-full ${
            score.total > previousScore
              ? "bg-emerald-100 text-emerald-700"
              : "bg-red-100 text-red-700"
          }`}>
            {score.total > previousScore ? "▲" : "▼"} {Math.abs(score.total - previousScore)} pts
          </span>
        )}
      </div>

      {/* Main score display */}
      <div className="flex items-center gap-8 mb-6">
        {/* SVG Circle */}
        <div className="relative flex-shrink-0">
          <svg width="130" height="130" viewBox="0 0 130 130">
            <circle cx="65" cy="65" r="54" fill="none" stroke="#e5e7eb" strokeWidth="10" />
            <circle
              cx="65" cy="65" r="54"
              fill="none"
              stroke={pct >= 80 ? "#10b981" : pct >= 60 ? "#3b82f6" : pct >= 40 ? "#eab308" : pct >= 20 ? "#f97316" : "#ef4444"}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              transform="rotate(-90 65 65)"
              style={{ transition: "stroke-dashoffset 1s ease" }}
            />
            <text x="65" y="60" textAnchor="middle" fontSize="28" fontWeight="bold" fill="#1f2937">
              {pct}
            </text>
            <text x="65" y="76" textAnchor="middle" fontSize="11" fill="#6b7280">
              / 100
            </text>
          </svg>
        </div>

        {/* Label & explanation */}
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">{cfg.emoji}</span>
            <span className={`text-xl font-extrabold ${cfg.color}`}>{score.label}</span>
          </div>
          {scoringExplanation && (
            <p className="text-sm text-gray-600 leading-relaxed">{scoringExplanation}</p>
          )}
        </div>
      </div>

      {/* Score Breakdown */}
      <div className="space-y-3">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Score Breakdown</p>
        {breakdownItems.map(({ key, label, max, icon }) => {
          const val = score.breakdown[key];
          const barPct = (val / max) * 100;
          return (
            <div key={key}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-gray-700 flex items-center gap-1.5">
                  <span>{icon}</span> {label}
                </span>
                <span className="text-sm font-bold text-gray-800">{val}<span className="text-gray-400 font-normal">/{max}</span></span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full ${cfg.bar} rounded-full transition-all duration-700`}
                  style={{ width: `${barPct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Scoring Legend */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Scoring Logic</p>
        <div className="flex flex-wrap gap-2">
          {Object.entries(scoreConfig).map(([label, c]) => (
            <span key={label} className={`text-xs px-2 py-0.5 rounded-full ${c.bg} ${c.color} font-medium`}>
              {c.emoji} {label}
            </span>
          ))}
        </div>
        <p className="text-xs text-gray-500 mt-2">
          Each of 4 dimensions scored 0–25. Total = sum (max 100).
          Goal · Steps · Timeline · Completeness.
        </p>
      </div>
    </div>
  );
}
