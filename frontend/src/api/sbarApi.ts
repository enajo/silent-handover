import { SBARResult } from "../types/handover";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

export async function generateSBAR(transcript: string): Promise<SBARResult> {
  const response = await fetch(`${API_URL}/api/sbar`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ transcript })
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || data.message || "Failed to generate SBAR");
  }

  return data;
}