const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

export async function transcribeAudio(
  audioBlob: Blob,
  language: string
): Promise<string> {
  const formData = new FormData();
  formData.append("audio", audioBlob, "recording.webm");
  formData.append("language", language);

  const response = await fetch(`${API_URL}/api/transcribe`, {
    method: "POST",
    body: formData
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || data.message || "Transcription failed");
  }

  return data.transcript;
}