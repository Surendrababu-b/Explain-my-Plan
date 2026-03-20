import type { StructuredPlan } from "../types";

interface Props {
  plan: StructuredPlan;
}

export default function StructuredPlanCard({ plan }: Props) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-5">
        <span className="text-xl">🗂️</span>
        <h2 className="text-lg font-bold text-gray-800">Structured Plan</h2>
      </div>

      <div className="space-y-4">
        {/* Goal */}
        <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-100">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-base">🎯</span>
            <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wider">Goal</span>
          </div>
          <p className="text-sm text-gray-800 leading-relaxed">{plan.goal}</p>
        </div>

        {/* Method */}
        <div className="p-4 bg-purple-50 rounded-xl border border-purple-100">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-base">🛠️</span>
            <span className="text-xs font-semibold text-purple-600 uppercase tracking-wider">Method / Approach</span>
          </div>
          <p className="text-sm text-gray-800 leading-relaxed">{plan.method}</p>
        </div>

        {/* Timeline */}
        <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-base">⏱️</span>
            <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">Timeline</span>
          </div>
          <p className={`text-sm leading-relaxed ${
            plan.timeline.toLowerCase().includes("not defined")
              ? "text-gray-400 italic"
              : "text-gray-800"
          }`}>
            {plan.timeline}
          </p>
        </div>

        {/* Steps */}
        {plan.steps.length > 0 && (
          <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-base">🔢</span>
              <span className="text-xs font-semibold text-emerald-600 uppercase tracking-wider">
                Identified Steps ({plan.steps.length})
              </span>
            </div>
            <ol className="space-y-2">
              {plan.steps.map((step, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-gray-800">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-200 text-emerald-800 font-bold text-xs flex items-center justify-center mt-0.5">
                    {i + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        )}

        {plan.steps.length === 0 && (
          <div className="p-4 bg-gray-50 rounded-xl border border-dashed border-gray-300">
            <div className="flex items-center gap-2">
              <span className="text-base">🔢</span>
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Steps</span>
            </div>
            <p className="text-sm text-gray-400 italic mt-1">No specific steps were identified in your input.</p>
          </div>
        )}
      </div>
    </div>
  );
}
