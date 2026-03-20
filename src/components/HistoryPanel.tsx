import type { AnalysisResult } from "../types";
import { Clock, ChevronRight } from "lucide-react";

interface Props {
  history: AnalysisResult[];
  onSelect: (item: AnalysisResult) => void;
  onClear: () => void;
}

export default function HistoryPanel({ history, onSelect, onClear }: Props) {
  if (history.length === 0) return null;

  const scoreColor = (score: number) => {
    if (score >= 80) return "text-emerald-600 bg-emerald-100";
    if (score >= 60) return "text-blue-600 bg-blue-100";
    if (score >= 40) return "text-yellow-600 bg-yellow-100";
    if (score >= 20) return "text-orange-600 bg-orange-100";
    return "text-red-600 bg-red-100";
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Clock size={18} className="text-gray-500" />
          <h3 className="font-bold text-gray-800">Recent Analyses</h3>
        </div>
        <button
          onClick={onClear}
          className="text-xs text-gray-400 hover:text-red-500 transition-colors"
        >
          Clear All
        </button>
      </div>

      <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
        {history.map((item, i) => (
          <button
            key={i}
            onClick={() => onSelect(item)}
            className="w-full text-left p-3 rounded-xl hover:bg-gray-50 border border-transparent hover:border-gray-200 transition-all group flex items-center gap-3"
          >
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gray-700 truncate font-medium group-hover:text-indigo-700">
                {item.rawInput}
              </p>
              <p className="text-xs text-gray-400 mt-0.5">
                {new Date(item.createdAt).toLocaleString()} · v{item.analysisVersion}
              </p>
            </div>
            <span className={`flex-shrink-0 text-xs font-bold px-2 py-1 rounded-full ${scoreColor(item.clarityScore.total)}`}>
              {item.clarityScore.total}
            </span>
            <ChevronRight size={14} className="text-gray-400 group-hover:text-indigo-500 flex-shrink-0" />
          </button>
        ))}
      </div>
    </div>
  );
}
