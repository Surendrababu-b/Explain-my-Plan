import { AlertTriangle, Key, ExternalLink } from "lucide-react";

interface Props {
  onKeySubmit: (key: string) => void;
}

export default function ApiKeyBanner({ onKeySubmit }: Props) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const key = (form.elements.namedItem("apikey") as HTMLInputElement).value.trim();
    if (key) onKeySubmit(key);
  };

  return (
    <div className="rounded-2xl border-2 border-orange-200 bg-orange-50 p-6 shadow-sm">
      <div className="flex items-start gap-3 mb-4">
        <AlertTriangle className="text-orange-500 flex-shrink-0 mt-0.5" size={22} />
        <div>
          <h3 className="font-bold text-orange-800 text-base">Gemini API Key Required</h3>
          <p className="text-sm text-orange-700 mt-1">
            No API key is configured. You can enter your Gemini API key below to use this app,
            or add <code className="bg-orange-100 px-1 rounded text-xs">VITE_GEMINI_API_KEY</code> to your <code className="bg-orange-100 px-1 rounded text-xs">.env</code> file.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex gap-3">
        <div className="relative flex-1">
          <Key size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            name="apikey"
            type="password"
            placeholder="Paste your Gemini API key here..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-orange-300 focus:outline-none focus:ring-2 focus:ring-orange-400 text-sm bg-white"
          />
        </div>
        <button
          type="submit"
          className="px-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm transition-colors"
        >
          Use Key
        </button>
      </form>

      <a
        href="https://aistudio.google.com/app/apikey"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 mt-3 text-xs text-orange-600 hover:text-orange-800 underline"
      >
        <ExternalLink size={12} />
        Get a free Gemini API key at aistudio.google.com
      </a>
    </div>
  );
}
