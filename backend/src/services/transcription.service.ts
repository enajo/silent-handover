import fs from "fs";
import OpenAI from "openai";

function getClient() {
  if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === "your_api_key_here") {
    throw new Error("OPENAI_API_KEY is missing");
  }

  return new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
  });
}

export async function transcribeAudio(filePath: string, language?: string) {
  const client = getClient();

  const transcription = await client.audio.transcriptions.create({
    file: fs.createReadStream(filePath),
    model: "gpt-4o-mini-transcribe",
    language: language || undefined
  });

  return transcription.text;
}