# 🧠 Explain My Plan — AI Clarity & Structuring Tool

> **KALNET Intern Assignment** | Built with React + Vite + Tailwind CSS + Google Gemini AI

Transform your vague ideas and unstructured plans into clear, actionable, structured outputs — powered by Google Gemini 1.5 Flash.

---

## 🚀 Live Demo

[**→ View Live App**](https://your-vercel-url.vercel.app)

---

## ✨ Features

| Feature | Description |
|---|---|
| 🎯 **AI Structuring Engine** | Converts raw input into Goal, Method, Steps, and Timeline |
| ⚠️ **Missing Elements Detection** | Identifies gaps: Goal Clarity, Execution Steps, Resources, Timeline |
| ✨ **Simplified Version** | Concise, clean restatement of your plan |
| 🚀 **Actionable Next Steps** | 5–7 practical, immediately actionable tasks |
| 📊 **Clarity Score (0–100)** | Transparent scoring across 4 dimensions |
| 🔄 **Iteration Capability** | Re-run analysis to observe score improvements |
| 📊 **Before vs After** | Visual comparison of raw vs structured plan |
| 📄 **PDF Export** | Download full analysis as a PDF report |
| 🕐 **Session History** | View and reload previous analyses |
| 🗄️ **MongoDB Storage** | Optional persistent storage of all analyses |

---

## 🛠️ Tech Stack

- **Frontend:** React 19, Vite, TypeScript, Tailwind CSS v4
- **AI:** Google Gemini 1.5 Flash API (via direct HTTP)
- **Database:** MongoDB Atlas Data API (optional, HTTP-based)
- **Export:** jsPDF
- **Deployment:** Vercel

---

## ⚙️ Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/explain-my-plan.git
cd explain-my-plan
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Copy the example env file:

```bash
cp .env.example .env
```

Edit `.env` and add your keys:

```env
# Required
VITE_GEMINI_API_KEY=your_gemini_api_key_here

# Optional (for history persistence)
VITE_MONGODB_DATA_API_KEY=your_mongodb_data_api_key_here
VITE_MONGODB_APP_ID=your_mongodb_app_id_here
VITE_MONGODB_CLUSTER=Cluster0
VITE_MONGODB_DATABASE=explain_my_plan
VITE_MONGODB_COLLECTION=analyses
```

#### Getting a Gemini API Key (Free)
1. Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Click "Create API Key"
3. Copy and paste it into `.env`

#### Setting Up MongoDB Atlas (Optional)
1. Create a free account at [cloud.mongodb.com](https://cloud.mongodb.com)
2. Create a free M0 cluster
3. Go to **Data API** → Enable → Create API Key
4. Note your **App ID** from the Data API section

### 4. Run Locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

### 5. Build for Production

```bash
npm run build
```

---

## 🚀 Deploy to Vercel

1. Push to GitHub
2. Import repo at [vercel.com/new](https://vercel.com/new)
3. Add environment variables in **Vercel Dashboard → Project Settings → Environment Variables**
4. Deploy!

> **Note:** The API key is embedded in the frontend build at build time (via `VITE_` prefix). This is fine for assignment/demo purposes. For production, proxy through a serverless function.

---

## 🧠 Prompt Design Explanation

The Gemini prompt uses a **3-layer architecture**:

### Layer 1 — Role Setup
```
"You are an expert plan analyst and strategic thinking coach..."
```
Establishes the AI's persona to bias responses toward structured, practical thinking.

### Layer 2 — Task Definition
Clear, precise instructions for what to extract:
- Goal, Method, Steps, Timeline from the raw input
- Missing element analysis with `missing: true/false` flags
- Simplified single-sentence summary
- 5–7 actionable next steps

### Layer 3 — Schema Enforcement
- Uses `response_mime_type: "application/json"` (Gemini 1.5 Flash feature)
- Provides exact JSON schema in the prompt
- Includes explicit **scoring guide** with numeric ranges
- `temperature: 0.4` for consistent, structured output (not too creative)

This approach ensures **consistent, parseable responses** every time.

---

## 📊 Clarity Score Logic

The score is **transparent, additive, and dimension-based**:

```
Total Score (0–100) = 
  Goal Score (0–25) + Steps Score (0–25) + Timeline Score (0–25) + Completeness Score (0–25)
```

### Dimension Scoring Guide

| Dimension | 0 pts | 5–12 pts | 13–18 pts | 19–22 pts | 23–25 pts |
|---|---|---|---|---|---|
| **Goal** | No goal | Very vague | Partial goal | Clear goal | Specific & measurable |
| **Steps** | No steps | Vague direction | Some implied | Most clear | All defined |
| **Timeline** | None | Vague ("soon") | General | Specific timeframe | Exact deadline |
| **Completeness** | Missing everything | Major gaps | Some gaps | Mostly complete | Very complete |

### Score Labels

| Range | Label |
|---|---|
| 0–20 | 😶‍🌫️ Very Vague |
| 21–40 | 🤔 Needs Work |
| 41–60 | 🌤️ Getting Clear |
| 61–80 | ✅ Clear |
| 81–100 | 💎 Crystal Clear |

The scoring is **AI-evaluated** but follows explicit rules defined in the prompt — ensuring consistency and transparency.

---

## 📝 Short Note (200 words)

### Challenges Faced

The main challenge was getting **consistent JSON output** from the LLM. Early attempts without JSON mode resulted in markdown-wrapped responses or schema deviations. Using Gemini's `response_mime_type: "application/json"` with a detailed in-prompt schema solved this. I also added a fallback JSON extraction regex for edge cases.

A second challenge was the **scoring consistency** — AI models tend to be generous. I solved this by providing explicit numeric ranges in the prompt for each scoring tier, reducing the model's creative latitude.

### AI Prompting Approach

My approach used **multi-layer prompting**:
1. **Role definition** — gives the model a persona that naturally produces structured thinking
2. **Explicit schema** — shows the exact JSON structure expected, not just described in words
3. **Scoring rules as a table** — removes ambiguity about what constitutes each score level
4. **Temperature control** — `0.4` balances creativity with consistency

The key insight was: **the more specific your schema and constraints, the more reliable the output**. Rather than asking the AI to "analyze a plan," I told it exactly what fields to fill and how to fill them.

---

## 📁 Project Structure

```
explain-my-plan/
├── src/
│   ├── App.tsx                    # Main app component
│   ├── types/index.ts             # TypeScript interfaces
│   ├── services/
│   │   ├── gemini.ts              # Gemini API + prompt design
│   │   ├── mongodb.ts             # MongoDB Atlas Data API
│   │   └── export.ts             # PDF export
│   └── components/
│       ├── InputPanel.tsx         # User input form
│       ├── ClarityScoreCard.tsx   # Score visualization
│       ├── StructuredPlanCard.tsx # Goal/Method/Steps/Timeline
│       ├── MissingElementsCard.tsx# Gap analysis
│       ├── ActionableStepsCard.tsx# Next steps list
│       ├── BeforeAfterCard.tsx    # Raw vs simplified comparison
│       ├── HistoryPanel.tsx       # Session history
│       └── ApiKeyBanner.tsx       # API key input UI
├── .env                           # Environment variables (not committed)
├── .env.example                   # Template for env vars
└── README.md
```

---

## 📄 License

MIT — Built for KALNET Internship Assignment
