// ============================================================
// MongoDB Atlas Data API Service
// ============================================================
// Uses MongoDB Atlas Data API (HTTP-based) so no Node.js
// backend is needed — works directly from the browser.
// This is optional — the app works fully without it.
// ============================================================

import type { AnalysisResult } from "../types";

const API_KEY = import.meta.env.VITE_MONGODB_DATA_API_KEY;
const APP_ID = import.meta.env.VITE_MONGODB_APP_ID;
const CLUSTER = import.meta.env.VITE_MONGODB_CLUSTER || "Cluster0";
const DATABASE = import.meta.env.VITE_MONGODB_DATABASE || "explain_my_plan";
const COLLECTION = import.meta.env.VITE_MONGODB_COLLECTION || "analyses";

const BASE_URL = `https://data.mongodb-api.com/app/${APP_ID}/endpoint/data/v1`;

// Check if MongoDB is configured
export function isMongoConfigured(): boolean {
  return (
    !!API_KEY &&
    API_KEY !== "your_mongodb_data_api_key_here" &&
    !!APP_ID &&
    APP_ID !== "your_mongodb_app_id_here"
  );
}

async function mongoRequest(action: string, body: Record<string, unknown>) {
  const response = await fetch(`${BASE_URL}/action/${action}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "api-key": API_KEY,
    },
    body: JSON.stringify({
      dataSource: CLUSTER,
      database: DATABASE,
      collection: COLLECTION,
      ...body,
    }),
  });

  if (!response.ok) {
    throw new Error(`MongoDB API error: ${response.status}`);
  }

  return response.json();
}

export async function saveAnalysis(analysis: AnalysisResult): Promise<string | null> {
  if (!isMongoConfigured()) return null;

  try {
    const result = await mongoRequest("insertOne", {
      document: {
        ...analysis,
        createdAt: { $date: analysis.createdAt },
      },
    });
    return result.insertedId ?? null;
  } catch (err) {
    console.warn("MongoDB save failed (non-critical):", err);
    return null;
  }
}

export async function getHistory(): Promise<AnalysisResult[]> {
  if (!isMongoConfigured()) return [];

  try {
    const result = await mongoRequest("find", {
      sort: { createdAt: -1 },
      limit: 20,
    });
    return result.documents ?? [];
  } catch (err) {
    console.warn("MongoDB fetch failed (non-critical):", err);
    return [];
  }
}
