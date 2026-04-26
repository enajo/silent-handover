import OpenAI from "openai";

function getClient(): OpenAI | null {
  if (
    !process.env.OPENAI_API_KEY ||
    process.env.OPENAI_API_KEY === "your_api_key_here"
  ) {
    return null;
  }

  return new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
  });
}

export interface SBARResult {
  situation: string;
  background: string;
  assessment: string;
  recommendation: string;
  redFlags: string[];
}

export async function generateSBAR(transcript: string): Promise<SBARResult> {
  if (!transcript.trim()) {
    throw new Error("Transcript is required");
  }

  const client = getClient();

  // ✅ If no API key → fallback mode
  if (!client) {
    return generateFallbackSBAR(transcript);
  }

  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    temperature: 0.2,
    messages: [
      {
        role: "system",
        content:
          "You convert emergency intake transcripts into SBAR handover summaries. Do not diagnose. Do not invent facts. Return only valid JSON."
      },
      {
        role: "user",
        content: `
Create an SBAR summary from this chest-pain intake transcript.

Return JSON only with:
{
  "situation": "",
  "background": "",
  "assessment": "",
  "recommendation": "",
  "redFlags": []
}

Transcript:
${transcript}
`
      }
    ]
  });

  const content = response.choices[0]?.message?.content;

  if (!content) {
    throw new Error("AI returned empty SBAR response");
  }

  try {
    return JSON.parse(content) as SBARResult;
  } catch (err) {
    console.error("Failed to parse AI response:", content);
    throw new Error("Invalid AI response format");
  }
}

function generateFallbackSBAR(transcript: string): SBARResult {
  return {
    situation: "Patient reports chest pain during emergency intake.",
    background: transcript.slice(0, 300),
    assessment:
      "High-acuity chest pain presentation. Nurse review required before doctor notification.",
    recommendation:
      "Urgent clinical review recommended. Confirm onset, severity, radiation, breathing difficulty, and vital signs.",
    redFlags: ["chest pain", "possible cardiac symptoms", "language barrier"]
  };
}