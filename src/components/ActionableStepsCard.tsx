interface Props {
  steps: string[];
}

export default function ActionableStepsCard({ steps }: Props) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-5">
        <span className="text-xl">🚀</span>
        <h2 className="text-lg font-bold text-gray-800">Actionable Next Steps</h2>
        <span className="ml-auto text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-100 text-indigo-700">
          {steps.length} steps
        </span>
      </div>

      <div className="space-y-3">
        {steps.map((step, i) => (
          <div key={i} className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors group">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white font-bold text-sm flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              {i + 1}
            </div>
            <p className="text-sm text-gray-700 leading-relaxed pt-1">{step}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 p-3 bg-indigo-50 rounded-xl border border-indigo-100">
        <p className="text-xs text-indigo-600 font-medium">
          💡 Tip: Start with Step 1 within 24 hours to build momentum. Don't try to do everything at once.
        </p>
      </div>
    </div>
  );
}
