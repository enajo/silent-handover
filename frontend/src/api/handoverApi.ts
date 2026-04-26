import { CreateHandoverInput, Handover } from "../types/handover";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

export async function createHandover(input: CreateHandoverInput): Promise<Handover> {
  const response = await fetch(`${API_URL}/api/handovers`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(input)
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || data.message || "Failed to create handover");
  }

  return data;
}

export async function getNurseHistory(): Promise<Handover[]> {
  const response = await fetch(`${API_URL}/api/handovers/nurse`);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || data.message || "Failed to load nurse history");
  }

  return data;
}

export async function getDoctorHistory(): Promise<Handover[]> {
  const response = await fetch(`${API_URL}/api/handovers/doctor`);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || data.message || "Failed to load doctor history");
  }

  return data;
}

export async function acknowledgeHandover(id: number): Promise<Handover> {
  const response = await fetch(`${API_URL}/api/handovers/${id}/acknowledge`, {
    method: "PATCH"
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || data.message || "Failed to acknowledge handover");
  }

  return data;
}

export async function archiveHandover(
  id: number,
  role: "nurse" | "doctor"
): Promise<void> {
  const response = await fetch(`${API_URL}/api/handovers/${id}/archive?role=${role}`, {
    method: "PATCH"
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || data.message || "Failed to archive handover");
  }
}

export async function archiveManyHandovers(
  ids: number[],
  role: "nurse" | "doctor"
): Promise<void> {
  const response = await fetch(`${API_URL}/api/handovers/archive-many?role=${role}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ ids })
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || data.message || "Failed to archive handovers");
  }
}

export async function clearHistory(role: "nurse" | "doctor"): Promise<void> {
  const response = await fetch(`${API_URL}/api/handovers/clear-history?role=${role}`, {
    method: "PATCH"
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || data.message || "Failed to clear history");
  }
}