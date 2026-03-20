import type { AnalysisResult } from "../types";

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

// Current 2026 Stable Endpoint
const GEMINI_ENDPOINT = "https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent";

function buildPrompt(userInput: string): string {
  return `
You are an expert plan analyst and strategic thinking coach. Analyze the user's raw input and return a JSON object.

USER'S RAW INPUT:
"""
${userInput}
"""

Return ONLY valid JSON. No markdown backticks. 
Constraint: "missing" fields must be actual booleans (true/false), not strings.

{
  "simplifiedVersion": "string",
  "structuredPlan": {
    "goal": "string",
    "method": "string",
    "steps": ["string"],
    "timeline": "string"
  },
  "missingElements": {
    "goalClarity": { "missing": boolean, "note": "string" },
    "executionSteps": { "missing": boolean, "note": "string" },
    "resourcesRequired": { "missing": boolean, "note": "string" },
    "timeline": { "missing": boolean, "note": "string" }
  },
  "actionableSteps": ["string"],
  "clarityScore": {
    "total": number,
    "breakdown": {
      "goalScore": number,
      "stepsScore": number,
      "timelineScore": number,
      "completenessScore": number
    },
    "label": "string",
    "scoringExplanation": "string"
  }
}
`.trim();
}

export async function analyzeplan(
  userInput: string,
  version: number = 1
): Promise<AnalysisResult> {
  if (!GEMINI_API_KEY) {
    throw new Error("Gemini API key is missing. Check your .env file.");
  }

  // 1. Wrap in a controller for potential timeout handling
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 30000); // 30s timeout

  try {
    const response = await fetch(`${GEMINI_ENDPOINT}?key=${GEMINI_API_KEY}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        contents: [{ parts: [{ text: buildPrompt(userInput) }] }],
        generationConfig: {
          response_mime_type: "application/json",
          temperature: 0.2, // Lowered for even better structural consistency
          maxOutputTokens: 2048,
        },
      }),
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(`Gemini API error ${response.status}: ${errorData.error?.message || "Invalid Request"}`);
    }

    const data = await response.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!rawText) throw new Error("The AI returned an empty response.");

    // 2. Clean and Parse
    const cleanJson = rawText.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(cleanJson);

    // 3. Final Score & Data Normalization
    // Use optional chaining and nullish coalescing to prevent "undefined" errors in UI
    const b = parsed.clarityScore?.breakdown || {};
    const total = 
      (Number(b.goalScore) || 0) + 
      (Number(b.stepsScore) || 0) + 
      (Number(b.timelineScore) || 0) + 
      (Number(b.completenessScore) || 0);

    parsed.clarityScore.total = Math.min(100, Math.max(0, total));

    // Ensure the label matches the calculated total
    const score = parsed.clarityScore.total;
    if (score <= 20) parsed.clarityScore.label = "Very Vague";
    else if (score <= 40) parsed.clarityScore.label = "Needs Work";
    else if (score <= 60) parsed.clarityScore.label = "Getting Clear";
    else if (score <= 80) parsed.clarityScore.label = "Clear";
    else parsed.clarityScore.label = "Crystal Clear";

    return {
      ...parsed,
      rawInput: userInput,
      analysisVersion: version,
      createdAt: new Date().toISOString(),
    };

  } catch (e: any) {
    if (e.name === 'AbortError') throw new Error("Request timed out. The AI is taking too long.");
    console.error("Gemini Service Error:", e);
    throw e;
  }
}