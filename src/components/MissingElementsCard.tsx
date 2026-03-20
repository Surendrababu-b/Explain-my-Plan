import type { MissingElements } from "../types";

interface Props {
  missing: MissingElements;
}

const categories = [
  { key: "goalClarity",       label: "Goal Clarity",       icon: "🎯", desc: "Is the goal specific and measurable?" },
  { key: "executionSteps",    label: "Execution Steps",    icon: "📋", desc: "Are concrete action steps defined?" },
  { key: "resourcesRequired", label: "Resources Required", icon: "🔧", desc: "Are budget, tools, or skills mentioned?" },
  { key: "timeline",          label: "Timeline",           icon: "⏱️", desc: "Is a deadline or time frame specified?" },
] as const;

export default function MissingElementsCard({ missing }: Props) {
  const missingCount = Object.values(missing).filter((v) => v.missing).length;
  const presentCount = 4 - missingCount;

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <span className="text-xl">⚠️</span>
          <h2 className="text-lg font-bold text-gray-800">Missing Elements</h2>
        </div>
        <div className="flex gap-2">
          {presentCount > 0 && (
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700">
              ✅ {presentCount} Present
            </span>
          )}
          {missingCount > 0 && (
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-red-100 text-red-700">
              ❌ {missingCount} Missing
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {categories.map(({ key, label, icon, desc }) => {
          const item = missing[key];
          const isMissing = item.missing;
          return (
            <div
              key={key}
              className={`rounded-xl p-4 border ${
                isMissing
                  ? "bg-red-50 border-red-200"
                  : "bg-emerald-50 border-emerald-200"
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex items-center gap-1.5">
                  <span className="text-base">{icon}</span>
                  <span className={`text-sm font-semibold ${isMissing ? "text-red-700" : "text-emerald-700"}`}>
                    {label}
                  </span>
                </div>
                <span className={`flex-shrink-0 text-sm font-bold ${isMissing ? "text-red-500" : "text-emerald-500"}`}>
                  {isMissing ? "❌" : "✅"}
                </span>
              </div>
              <p className="text-xs text-gray-500 mb-1 italic">{desc}</p>
              <p className="text-xs text-gray-700 leading-relaxed">{item.note}</p>
            </div>
          );
        })}
      </div>

      {missingCount === 0 && (
        <div className="mt-4 p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-center">
          <span className="text-sm text-emerald-700 font-semibold">
            🎉 Great! Your plan covers all key elements.
          </span>
        </div>
      )}
    </div>
  );
}
