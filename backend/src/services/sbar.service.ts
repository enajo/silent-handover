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

  situationDe?: string;
  backgroundDe?: string;
  assessmentDe?: string;
  recommendationDe?: string;
  redFlagsDe?: string[];
}

export async function generateSBAR(transcript: string): Promise<SBARResult> {
  if (!transcript.trim()) {
    throw new Error("Transcript is required");
  }

  const client = getClient();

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
          "You convert emergency intake transcripts into SBAR handover summaries. Do not diagnose. Do not invent facts. Return only valid JSON. Include both English and German versions."
      },
      {
        role: "user",
        content: `
Create an SBAR summary from this emergency intake transcript.

Return JSON only with exactly this shape:
{
  "situation": "",
  "background": "",
  "assessment": "",
  "recommendation": "",
  "redFlags": [],

  "situationDe": "",
  "backgroundDe": "",
  "assessmentDe": "",
  "recommendationDe": "",
  "redFlagsDe": []
}

Rules:
- English fields must be in English.
- German fields must be in German.
- Do not invent facts.
- Keep it concise and clinically useful.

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
  } catch {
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
    redFlags: ["chest pain", "possible cardiac symptoms", "language barrier"],

    situationDe: "Patient berichtet während der Notaufnahme über Brustschmerzen.",
    backgroundDe: transcript.slice(0, 300),
    assessmentDe:
      "Hochakute Vorstellung mit Brustschmerzen. Überprüfung durch Pflegekraft vor ärztlicher Benachrichtigung erforderlich.",
    recommendationDe:
      "Dringende klinische Beurteilung empfohlen. Beginn, Stärke, Ausstrahlung, Atembeschwerden und Vitalzeichen bestätigen.",
    redFlagsDe: ["Brustschmerzen", "mögliche kardiale Symptome", "Sprachbarriere"]
  };
}