import { useEffect, useState } from "react";
import SBARForm from "../components/SBARForm";
import { createHandover } from "../api/handoverApi";
import { SBARResult } from "../types/handover";

const emptySBAR: SBARResult = {
  situation: "",
  background: "",
  assessment: "",
  recommendation: "",
  redFlags: []
};

interface DraftData {
  patientCode: string;
  language: string;
  transcript: string;
  sbar: SBARResult;
}

export default function NurseReview() {
  const [draft, setDraft] = useState<DraftData | null>(null);
  const [sbar, setSbar] = useState<SBARResult>(emptySBAR);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const saved = sessionStorage.getItem("silent-handover-draft");

    if (saved) {
      const parsed = JSON.parse(saved) as DraftData;
      setDraft(parsed);
      setSbar(parsed.sbar);
      setSent(false);
    }
  }, []);

  async function handleApproveAndSend() {
    if (!draft || loading || sent) return;

    try {
      setLoading(true);
      setMessage("Sending handover to doctor dashboard...");

      await createHandover({
        patientCode: draft.patientCode,
        language: draft.language,
        rawTranscript: draft.transcript,

        situation: sbar.situation,
        background: sbar.background,
        assessment: sbar.assessment,
        recommendation: sbar.recommendation,
        redFlags: sbar.redFlags,

        situationDe: sbar.situationDe,
        backgroundDe: sbar.backgroundDe,
        assessmentDe: sbar.assessmentDe,
        recommendationDe: sbar.recommendationDe,
        redFlagsDe: sbar.redFlagsDe
      });

      sessionStorage.removeItem("silent-handover-draft");
      setSent(true);
      setMessage("Handover sent successfully.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Failed to send handover.");
    } finally {
      setLoading(false);
    }
  }

  if (!draft) {
    return (
      <section className="page-card review-page">
        <div className="empty-state">
          <span>📝</span>
          <h3>No draft handover yet</h3>
          <p>Go to Nurse Intake first to record or type a patient interaction.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="page-card review-page">
      <div className="page-hero">
        <div>
          <h2>Nurse Review</h2>
          <p>Review and edit the AI-generated SBAR before sending it to the doctor.</p>
        </div>
      </div>

      <div className="meta-grid">
        <div className="meta-card">
          <span>Patient code</span>
          <strong>{draft.patientCode}</strong>
        </div>

        <div className="meta-card">
          <span>Language</span>
          <strong>{draft.language.toUpperCase()}</strong>
        </div>

        <div className="meta-card">
          <span>Red flags</span>
          <strong>{sbar.redFlags.length}</strong>
        </div>
      </div>

      <div className="review-checklist">
        <strong>Before sending, check that:</strong>
        <ul>
          <li>The situation is clear and specific.</li>
          <li>Red flags and risks are not missing.</li>
          <li>The recommendation is actionable for the doctor.</li>
        </ul>
      </div>

      <SBARForm value={sbar} onChange={setSbar} />

      <div className="approve-panel">
        <div>
          <strong>{sent ? "Handover sent" : "Ready to send?"}</strong>
          <p>
            {sent
              ? "This verified SBAR has already been published to the doctor dashboard."
              : "This will publish the verified SBAR to the doctor dashboard."}
          </p>
        </div>

        <button
          className="primary-button generate-button"
          type="button"
          disabled={loading || sent}
          onClick={handleApproveAndSend}
        >
          {sent ? "Sent ✓" : loading ? "Sending..." : "Approve & Send"}
        </button>
      </div>

      {message && <p className="status-banner">ℹ️ {message}</p>}
    </section>
  );
}