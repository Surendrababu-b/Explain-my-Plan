// ============================================================
// Explain My Plan — Main App Component
// KALNET Intern Assignment
// ============================================================

import { useState, useRef, useCallback } from "react";
import { Download, Github, RefreshCcw, Sparkles, Brain } from "lucide-react";
import type { AnalysisResult, AnalysisStatus } from "./types";
import { analyzeplan } from "./services/gemini";
import { saveAnalysis, isMongoConfigured } from "./services/mongodb";
import { exportToPDF } from "./services/export";

import InputPanel from "./components/InputPanel";
import ClarityScoreCard from "./components/ClarityScoreCard";
import StructuredPlanCard from "./components/StructuredPlanCard";
import MissingElementsCard from "./components/MissingElementsCard";
import ActionableStepsCard from "./components/ActionableStepsCard";
import BeforeAfterCard from "./components/BeforeAfterCard";

import HistoryPanel from "./components/HistoryPanel";

export default function App() {
  const [status, setStatus]           = useState<AnalysisStatus>("idle");
  const [error, setError]             = useState<string | null>(null);
  const [result, setResult]           = useState<AnalysisResult | null>(null);
  const [history, setHistory]         = useState<AnalysisResult[]>([]);
  const [version, setVersion]         = useState(1);
  const [exporting, setExporting]     = useState(false);
  const [lastInput, setLastInput]     = useState("");
  const resultsRef                    = useRef<HTMLDivElement>(null);

  const handleAnalyze = useCallback(async (input: string) => {
    setStatus("loading");
    setError(null);
    setLastInput(input);

    try {
      const analysisResult = await analyzeplan(input, version);

      setResult(analysisResult);
      setHistory((prev) => [analysisResult, ...prev.slice(0, 19)]);
      setVersion((v) => v + 1);
      setStatus("success");

      // Save to MongoDB (non-blocking, optional)
      if (isMongoConfigured()) {
        saveAnalysis(analysisResult).catch(() => {/* non-critical */});
      }

      // Smooth scroll to results
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "An unexpected error occurred.");
    }
  }, [version]);

  const handleRerun = () => {
    if (lastInput) handleAnalyze(lastInput);
  };

  const handleHistorySelect = (item: AnalysisResult) => {
    setResult(item);
    setStatus("success");
    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  const handleExportPDF = async () => {
    if (!result) return;
    setExporting(true);
    try {
      await exportToPDF(result);
    } catch (err) {
      console.error("PDF export failed:", err);
    } finally {
      setExporting(false);
    }
  };

  const previousScore = history.length >= 2 ? history[1]?.clarityScore.total : undefined;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-purple-50/30">
      {/* ── Header ──────────────────────────────────────────── */}
      <header className="border-b border-gray-200 bg-white/80 backdrop-blur-sm sticky top-0 z-40 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center shadow-md">
              <Brain size={20} className="text-white" />
            </div>
            <div>
              <h1 className="text-base font-extrabold text-gray-900 leading-tight tracking-tight">
                Explain My Plan
              </h1>
              <p className="text-xs text-gray-500 leading-tight">AI Clarity & Structuring Tool</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {isMongoConfigured() && (
              <span className="hidden sm:flex items-center gap-1.5 text-xs text-emerald-600 font-medium bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                MongoDB Connected
              </span>
            )}
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-gray-600 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-full transition-colors font-medium"
            >
              <Github size={13} />
              GitHub
            </a>
            <span className="hidden sm:block text-xs text-gray-400 font-medium">KALNET</span>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">

        {/* ── Hero Section ────────────────────────────────────── */}
        {status === "idle" && !result && (
          <div className="text-center py-6 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-100 text-indigo-700 text-sm font-medium mb-4">
              <Sparkles size={15} />
              Powered by Google Gemini AI
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3 leading-tight">
              Turn your vague idea into a<br />
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                clear, structured plan
              </span>
            </h2>
            <p className="text-gray-600 text-base max-w-xl mx-auto">
              Paste any raw idea or plan below. Get a structured breakdown, missing elements, actionable steps, and a clarity score — instantly.
            </p>
          </div>
        )}

        {/* ── Input Panel ─────────────────────────────────────── */}
        <div className="max-w-3xl mx-auto">
          <InputPanel
            onAnalyze={handleAnalyze}
            isLoading={status === "loading"}
            initialValue={lastInput}
            version={version}
          />
        </div>

        {/* ── Error State ─────────────────────────────────────── */}
        {status === "error" && error && (
          <div className="max-w-3xl mx-auto">
            <div className="rounded-2xl border border-red-200 bg-red-50 p-5">
              <div className="flex items-start gap-3">
                <span className="text-xl flex-shrink-0">❌</span>
                <div>
                  <h3 className="font-bold text-red-800">Analysis Failed</h3>
                  <p className="text-sm text-red-700 mt-1">{error}</p>
                  <button
                    onClick={handleRerun}
                    className="mt-3 text-sm font-semibold text-red-700 hover:text-red-900 underline flex items-center gap-1"
                  >
                    <RefreshCcw size={13} /> Try Again
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── Loading State ───────────────────────────────────── */}
        {status === "loading" && (
          <div className="max-w-3xl mx-auto">
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50 p-8 text-center">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mx-auto mb-4 animate-pulse shadow-lg">
                <Brain size={24} className="text-white" />
              </div>
              <h3 className="font-bold text-indigo-800 text-lg mb-2">Analyzing Your Plan…</h3>
              <p className="text-sm text-indigo-600">
                Gemini AI is structuring your input, detecting gaps, and calculating your clarity score.
              </p>
              <div className="flex justify-center gap-1.5 mt-5">
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="w-2.5 h-2.5 rounded-full bg-indigo-400 animate-bounce"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── Results ─────────────────────────────────────────── */}
        {result && status === "success" && (
          <div ref={resultsRef} className="space-y-5">

            {/* Results header bar */}
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div>
                <h3 className="font-bold text-gray-900 text-lg">Analysis Results</h3>
                <p className="text-sm text-gray-500">
                  Version #{result.analysisVersion - 1} · {new Date(result.createdAt).toLocaleString()}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleRerun}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-sm font-medium text-gray-700 transition-colors shadow-sm"
                >
                  <RefreshCcw size={14} />
                  Re-analyze
                </button>
                <button
                  onClick={handleExportPDF}
                  disabled={exporting}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-sm font-medium text-white transition-colors shadow-sm"
                >
                  <Download size={14} />
                  {exporting ? "Exporting…" : "Export PDF"}
                </button>
              </div>
            </div>

            {/* Before vs After */}
            <BeforeAfterCard
              before={result.rawInput}
              after={result.simplifiedVersion}
              version={result.analysisVersion - 1}
            />

            {/* Clarity Score — full width, prominent */}
            <ClarityScoreCard
              score={result.clarityScore}
              scoringExplanation={(result.clarityScore as any).scoringExplanation}
              previousScore={previousScore}
            />

            {/* Two-column: Structured Plan + Missing Elements */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <StructuredPlanCard plan={result.structuredPlan} />
              <MissingElementsCard missing={result.missingElements} />
            </div>

            {/* Actionable Steps — full width */}
            <ActionableStepsCard steps={result.actionableSteps} />

            {/* Iteration prompt */}
            <div className="rounded-2xl border border-purple-200 bg-purple-50 p-5">
              <div className="flex items-start gap-3">
                <span className="text-xl">🔄</span>
                <div>
                  <h3 className="font-bold text-purple-800">Iterate & Improve</h3>
                  <p className="text-sm text-purple-700 mt-1">
                    Add more details to your plan — mention specific steps, a timeline, or the resources you have. Then click <strong>"Re-analyze"</strong> to see your clarity score improve!
                  </p>
                  <p className="text-xs text-purple-500 mt-2">
                    Current score: <strong>{result.clarityScore.total}/100</strong> ({result.clarityScore.label})
                    {previousScore !== undefined && previousScore !== result.clarityScore.total && (
                      <span className={`ml-2 font-semibold ${result.clarityScore.total > previousScore ? "text-emerald-600" : "text-red-500"}`}>
                        ({result.clarityScore.total > previousScore ? "+" : ""}{result.clarityScore.total - previousScore} from last run)
                      </span>
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── History Panel ───────────────────────────────────── */}
        {history.length > 1 && (
          <div className="max-w-3xl mx-auto">
            <HistoryPanel
              history={history.slice(1)} // skip current
              onSelect={handleHistorySelect}
              onClear={() => setHistory(result ? [history[0]] : [])}
            />
          </div>
        )}

      </main>

      {/* ── Footer ──────────────────────────────────────────── */}
      <footer className="border-t border-gray-200 bg-white/60 mt-12 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center space-y-2">
          <div className="flex items-center justify-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
              <Brain size={13} className="text-white" />
            </div>
            <span className="text-sm font-bold text-gray-800">Explain My Plan</span>
          </div>
          <p className="text-xs text-gray-500">
            KALNET Intern Assignment · Built with React + Vite + Tailwind CSS + Google Gemini AI
          </p>
          <p className="text-xs text-gray-400">
            Clarity Score = Goal (0–25) + Steps (0–25) + Timeline (0–25) + Completeness (0–25)
          </p>
        </div>
      </footer>
    </div>
  );
}
