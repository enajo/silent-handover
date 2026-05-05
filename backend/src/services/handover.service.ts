import { allQuery, getQuery, runQuery } from "../db/database";
import { CreateHandoverInput, Handover } from "../types/handover";

interface HandoverRow {
  id: number;
  patient_code: string;
  language: string;

  raw_transcript: string;
  translated_transcript?: string;

  situation: string;
  background: string;
  assessment: string;
  recommendation: string;
  red_flags: string;

  situation_de?: string;
  background_de?: string;
  assessment_de?: string;
  recommendation_de?: string;
  red_flags_de?: string;

  status: string;

  is_archived_for_nurse: number;
  is_archived_for_doctor: number;

  created_at: string;
  approved_at?: string;
  sent_at?: string;
  acknowledged_at?: string;
}

function parseJsonArray(value?: string): string[] {
  try {
    return JSON.parse(value || "[]");
  } catch {
    return [];
  }
}

function mapRow(row: HandoverRow): Handover {
  return {
    id: row.id,
    patientCode: row.patient_code,
    language: row.language,

    rawTranscript: row.raw_transcript,
    translatedTranscript: row.translated_transcript,

    situation: row.situation,
    background: row.background,
    assessment: row.assessment,
    recommendation: row.recommendation,
    redFlags: parseJsonArray(row.red_flags),

    situationDe: row.situation_de,
    backgroundDe: row.background_de,
    assessmentDe: row.assessment_de,
    recommendationDe: row.recommendation_de,
    redFlagsDe: parseJsonArray(row.red_flags_de),

    status: row.status as Handover["status"],

    isArchivedForNurse: Boolean(row.is_archived_for_nurse),
    isArchivedForDoctor: Boolean(row.is_archived_for_doctor),

    createdAt: row.created_at,
    approvedAt: row.approved_at,
    sentAt: row.sent_at,
    acknowledgedAt: row.acknowledged_at
  };
}

export async function createHandover(input: CreateHandoverInput): Promise<Handover> {
  const result = await runQuery(
    `
    INSERT INTO handovers (
      patient_code,
      language,
      raw_transcript,
      translated_transcript,

      situation,
      background,
      assessment,
      recommendation,
      red_flags,

      situation_de,
      background_de,
      assessment_de,
      recommendation_de,
      red_flags_de,

      status,
      approved_at,
      sent_at
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'sent', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
    `,
    [
      input.patientCode,
      input.language,
      input.rawTranscript,
      input.translatedTranscript || null,

      input.situation,
      input.background,
      input.assessment,
      input.recommendation,
      JSON.stringify(input.redFlags || []),

      input.situationDe || null,
      input.backgroundDe || null,
      input.assessmentDe || null,
      input.recommendationDe || null,
      JSON.stringify(input.redFlagsDe || [])
    ]
  );

  const handover = await getHandoverById(result.lastID);

  if (!handover) {
    throw new Error("Failed to create handover");
  }

  return handover;
}

export async function getHandoverById(id: number): Promise<Handover | undefined> {
  const row = await getQuery<HandoverRow>("SELECT * FROM handovers WHERE id = ?", [id]);
  return row ? mapRow(row) : undefined;
}

export async function getNurseHistory(): Promise<Handover[]> {
  const rows = await allQuery<HandoverRow>(
    `
    SELECT * FROM handovers
    WHERE is_archived_for_nurse = 0
    ORDER BY created_at DESC
    `
  );

  return rows.map(mapRow);
}

export async function getDoctorHistory(): Promise<Handover[]> {
  const rows = await allQuery<HandoverRow>(
    `
    SELECT * FROM handovers
    WHERE is_archived_for_doctor = 0
    ORDER BY created_at DESC
    `
  );

  return rows.map(mapRow);
}

export async function acknowledgeHandover(id: number): Promise<Handover> {
  await runQuery(
    `
    UPDATE handovers
    SET status = 'acknowledged',
        acknowledged_at = CURRENT_TIMESTAMP
    WHERE id = ?
    `,
    [id]
  );

  const handover = await getHandoverById(id);

  if (!handover) {
    throw new Error("Handover not found");
  }

  return handover;
}

export async function archiveHandoverForRole(
  id: number,
  role: "nurse" | "doctor"
): Promise<void> {
  const column = role === "nurse" ? "is_archived_for_nurse" : "is_archived_for_doctor";

  await runQuery(`UPDATE handovers SET ${column} = 1 WHERE id = ?`, [id]);
}

export async function archiveManyForRole(
  ids: number[],
  role: "nurse" | "doctor"
): Promise<void> {
  if (!ids.length) return;

  const column = role === "nurse" ? "is_archived_for_nurse" : "is_archived_for_doctor";
  const placeholders = ids.map(() => "?").join(",");

  await runQuery(`UPDATE handovers SET ${column} = 1 WHERE id IN (${placeholders})`, ids);
}

export async function clearHistoryForRole(role: "nurse" | "doctor"): Promise<void> {
  const column = role === "nurse" ? "is_archived_for_nurse" : "is_archived_for_doctor";
  await runQuery(`UPDATE handovers SET ${column} = 1`);
}