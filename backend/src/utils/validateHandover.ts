import { CreateHandoverInput } from "../types/handover";

export function validateHandoverInput(input: Partial<CreateHandoverInput>): string | null {
  if (!input.patientCode?.trim()) return "Patient code is required";
  if (!input.language?.trim()) return "Language is required";
  if (!input.rawTranscript?.trim()) return "Raw transcript is required";
  if (!input.situation?.trim()) return "Situation is required";
  if (!input.background?.trim()) return "Background is required";
  if (!input.assessment?.trim()) return "Assessment is required";
  if (!input.recommendation?.trim()) return "Recommendation is required";

  if (!Array.isArray(input.redFlags)) {
    return "Red flags must be an array";
  }

  return null;
}