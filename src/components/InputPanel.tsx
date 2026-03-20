import { useState } from "react";
import { Loader2, Sparkles, RotateCcw } from "lucide-react";

interface Props {
  onAnalyze: (input: string) => void;
  isLoading: boolean;
  initialValue?: string;
  version?: number;
}

const EXAMPLES = [
  "I want to start a YouTube channel and earn money quickly",
  "I'm going to learn coding and get a job in 3 months",
  "I want to launch a mobile app for local food delivery",
  "I plan to lose 10kg and get fit by working out",
  "I want to start a freelancing business selling graphic design",
];

export default function InputPanel({ onAnalyze, isLoading, initialValue = "", version = 0 }: Props) {
  const [input, setInput] = useState(initialValue);
  const charLimit = 1000;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    onAnalyze(input.trim());
  };

  const loadExample = (example: string) => {
    setInput(example);
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xl">📝</span>
        <h2 className="text-lg font-bold text-gray-800">Your Idea or Plan</h2>
        {version > 1 && (
          <span className="ml-auto text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-100 text-blue-700 flex items-center gap-1">
            <RotateCcw size={10} /> Re-running #{version}
          </span>
        )}
      </div>
      <p className="text-sm text-gray-500 mb-4">
        Describe your idea, goal, or plan in plain language — the more detail, the better the analysis.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value.slice(0, charLimit))}
            placeholder='e.g., "I want to start a YouTube channel and earn money quickly by making tech review videos..."'
            rows={5}
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent text-sm text-gray-800 placeholder-gray-400 resize-none transition-all"
            disabled={isLoading}
          />
          <div className="absolute bottom-3 right-3 text-xs text-gray-400">
            {input.length}/{charLimit}
          </div>
        </div>

        {/* Example prompts */}
        <div className="mt-3 flex flex-wrap gap-2">
          <span className="text-xs text-gray-400 self-center">Try:</span>
          {EXAMPLES.slice(0, 3).map((ex, i) => (
            <button
              key={i}
              type="button"
              onClick={() => loadExample(ex)}
              className="text-xs px-3 py-1.5 rounded-full bg-gray-100 hover:bg-indigo-100 text-gray-600 hover:text-indigo-700 transition-colors border border-gray-200 hover:border-indigo-200"
            >
              {ex.length > 45 ? ex.slice(0, 42) + "..." : ex}
            </button>
          ))}
        </div>

        <button
          type="submit"
          disabled={!input.trim() || isLoading}
          className="mt-4 w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 disabled:from-gray-300 disabled:to-gray-300 disabled:cursor-not-allowed text-white font-semibold text-sm transition-all shadow-md hover:shadow-lg active:scale-[0.98]"
        >
          {isLoading ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Analyzing your plan…
            </>
          ) : (
            <>
              <Sparkles size={18} />
              {version > 1 ? "Re-Analyze Plan" : "Analyze My Plan"}
            </>
          )}
        </button>
      </form>
    </div>
  );
}
