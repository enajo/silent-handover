import fs from "fs";
import path from "path";
import { initializeDatabase } from "./database";
import { createHandover } from "../services/handover.service";
import { generateSBAR } from "../services/sbar.service";

interface SampleCase {
  patientCode: string;
  language: string;
  rawTranscript: string;
  englishTranslation: string;
}

async function seed() {
  await initializeDatabase();

  const sampleDir = path.join(__dirname, "../../../sample-cases");
  const files = [
    "chest-pain-german.json",
    "chest-pain-turkish.json",
    "chest-pain-arabic.json"
  ];

  for (const file of files) {
    const content = fs.readFileSync(path.join(sampleDir, file), "utf-8");
    const sample = JSON.parse(content) as SampleCase;
    const sbar = await generateSBAR(sample.englishTranslation);

    await createHandover({
      patientCode: sample.patientCode,
      language: sample.language,
      rawTranscript: sample.rawTranscript,
      translatedTranscript: sample.englishTranslation,
      situation: sbar.situation,
      background: sbar.background,
      assessment: sbar.assessment,
      recommendation: sbar.recommendation,
      redFlags: sbar.redFlags
    });

    console.log(`Seeded ${sample.patientCode}`);
  }

  console.log("Seeding complete");
  process.exit(0);
}

seed().catch((error) => {
  console.error("Seeding failed:", error);
  process.exit(1);
});