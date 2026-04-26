export type HandoverStatus = "draft" | "approved" | "sent" | "acknowledged";

export interface Handover {
  id: number;
  patientCode: string;
  language: string;
  rawTranscript: string;
  translatedTranscript?: string;
  situation: string;
  background: string;
  assessment: string;
  recommendation: string;
  redFlags: string[];
  status: HandoverStatus;
  isArchivedForNurse: boolean;
  isArchivedForDoctor: boolean;
  createdAt: string;
  approvedAt?: string;
  acknowledgedAt?: string;
}

export interface SBARResult {
  situation: string;
  background: string;
  assessment: string;
  recommendation: string;
  redFlags: string[];
}

export interface CreateHandoverInput {
  patientCode: string;
  language: string;
  rawTranscript: string;
  translatedTranscript?: string;
  situation: string;
  background: string;
  assessment: string;
  recommendation: string;
  redFlags: string[];
}