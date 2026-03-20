// ============================================================
// Core Types for Explain My Plan
// ============================================================

export interface StructuredPlan {
  goal: string;
  method: string;
  steps: string[];
  timeline: string;
}

export interface MissingElements {
  goalClarity: { missing: boolean; note: string };
  executionSteps: { missing: boolean; note: string };
  resourcesRequired: { missing: boolean; note: string };
  timeline: { missing: boolean; note: string };
}

export interface ClarityScore {
  total: number; // 0–100
  breakdown: {
    goalScore: number;     // 0–25
    stepsScore: number;    // 0–25
    timelineScore: number; // 0–25
    completenessScore: number; // 0–25
  };
  label: "Very Vague" | "Needs Work" | "Getting Clear" | "Clear" | "Crystal Clear";
}

export interface AnalysisResult {
  _id?: string;
  rawInput: string;
  simplifiedVersion: string;
  structuredPlan: StructuredPlan;
  missingElements: MissingElements;
  actionableSteps: string[];
  clarityScore: ClarityScore;
  analysisVersion: number; // increments on re-run
  createdAt: string;
}

export type AnalysisStatus = "idle" | "loading" | "success" | "error";
