interface Props {
  before: string;
  after: string;
  version: number;
}

export default function BeforeAfterCard({ before, after, version }: Props) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-5">
        <span className="text-xl">✨</span>
        <h2 className="text-lg font-bold text-gray-800">Before vs After</h2>
        {version > 1 && (
          <span className="ml-auto text-xs font-semibold px-2.5 py-1 rounded-full bg-purple-100 text-purple-700">
            Iteration #{version}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Before */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Before (Raw Input)</span>
          </div>
          <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 min-h-[80px]">
            <p className="text-sm text-gray-600 leading-relaxed italic">"{before}"</p>
          </div>
        </div>

        {/* After */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 rounded-full bg-emerald-400" />
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">After (AI Clarified)</span>
          </div>
          <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 min-h-[80px]">
            <p className="text-sm text-emerald-800 leading-relaxed font-medium">"{after}"</p>
          </div>
        </div>
      </div>

      {/* Arrow connector for visual flow */}
      <div className="hidden md:flex items-center justify-center mt-3">
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <span className="w-16 h-px bg-gray-300" />
          <span>🔄 AI Structured</span>
          <span className="w-16 h-px bg-gray-300" />
        </div>
      </div>
    </div>
  );
}
