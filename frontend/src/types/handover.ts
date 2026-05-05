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

  situationDe?: string;
  backgroundDe?: string;
  assessmentDe?: string;
  recommendationDe?: string;
  redFlagsDe?: string[];

  status: HandoverStatus;

  isArchivedForNurse: boolean;
  isArchivedForDoctor: boolean;

  createdAt: string;
  approvedAt?: string;
  sentAt?: string;
  acknowledgedAt?: string;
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

  situationDe?: string;
  backgroundDe?: string;
  assessmentDe?: string;
  recommendationDe?: string;
  redFlagsDe?: string[];
}

export interface SBARResult {
  situation: string;
  background: string;
  assessment: string;
  recommendation: string;
  redFlags: string[];
}

export interface ApiError {
  message: string;
  statusCode?: number;
}