import type { HealthResponse, ModelInfoResponse, PredictionResponse } from "./types";

const API_BASE = (import.meta.env.VITE_API_BASE_URL ?? "").replace(/\/$/, "");

export async function fetchHealth(): Promise<HealthResponse> {
  const response = await fetch(`${API_BASE}/api/health`);
  if (!response.ok) {
    throw new Error(`Health check failed (${response.status})`);
  }
  return response.json();
}

export async function fetchModelInfo(): Promise<ModelInfoResponse> {
  const response = await fetch(`${API_BASE}/api/model-info`);
  if (!response.ok) {
    throw new Error(`Model info failed (${response.status})`);
  }
  return response.json();
}

export async function predictLeafImage(file: File): Promise<PredictionResponse> {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${API_BASE}/api/predict`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    let message = `Prediction failed (${response.status})`;
    try {
      const errBody = await response.json();
      if (errBody?.detail) {
        message = String(errBody.detail);
      }
    } catch {
      // keep default message
    }
    throw new Error(message);
  }

  return response.json();
}
