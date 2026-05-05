import { useState } from "react";
import { Handover } from "../types/handover";
import RedFlagBadge from "./RedFlagBadge";

interface HandoverCardProps {
  handover: Handover;
  selectable?: boolean;
  selected?: boolean;
  onSelect?: (id: number, selected: boolean) => void;
  onArchive?: (id: number) => void;
  onAcknowledge?: (id: number) => void;
  doctorView?: boolean;
}

export default function HandoverCard({
  handover,
  selectable = false,
  selected = false,
  onSelect,
  onArchive,
  onAcknowledge,
  doctorView = false
}: HandoverCardProps) {
  const [viewMode, setViewMode] = useState<"sbar" | "raw">("sbar");
  const [language, setLanguage] = useState<"en" | "de">("en");

  const useGerman = language === "de" && Boolean(handover.situationDe);

  const sbar = {
    situation: useGerman ? handover.situationDe : handover.situation,
    background: useGerman ? handover.backgroundDe : handover.background,
    assessment: useGerman ? handover.assessmentDe : handover.assessment,
    recommendation: useGerman ? handover.recommendationDe : handover.recommendation,
    redFlags: useGerman && handover.redFlagsDe?.length ? handover.redFlagsDe : handover.redFlags
  };

  const timeline = [
    { label: "Patient intake captured", time: handover.createdAt },
    { label: "Nurse approved handover", time: handover.approvedAt },
    { label: "Sent to doctor", time: handover.sentAt || handover.approvedAt },
    { label: "Doctor acknowledged", time: handover.acknowledgedAt }
  ];

  function formatTime(value?: string) {
    if (!value) return "Pending";
    return new Date(value).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    });
  }

  return (
    <article className="handover-card">
      <div className="handover-card-header">
        <div>
          <h3>{handover.patientCode}</h3>
          <p>
            {handover.language.toUpperCase()} · {handover.status} ·{" "}
            {new Date(handover.createdAt).toLocaleString()}
          </p>
        </div>

        {selectable && (
          <input
            type="checkbox"
            checked={selected}
            onChange={(event) => onSelect?.(handover.id, event.target.checked)}
            aria-label={`Select handover ${handover.patientCode}`}
          />
        )}
      </div>

      {doctorView && (
        <div className="handover-controls">
          <div className="segmented-control">
            <button
              type="button"
              className={viewMode === "sbar" ? "active" : ""}
              onClick={() => setViewMode("sbar")}
            >
              Structured SBAR
            </button>

            <button
              type="button"
              className={viewMode === "raw" ? "active" : ""}
              onClick={() => setViewMode("raw")}
            >
              Raw Transcript
            </button>
          </div>

          <div className="segmented-control">
            <button
              type="button"
              className={language === "en" ? "active" : ""}
              onClick={() => setLanguage("en")}
            >
              English
            </button>

            <button
              type="button"
              className={language === "de" ? "active" : ""}
              onClick={() => setLanguage("de")}
            >
              German
            </button>
          </div>
        </div>
      )}

      {viewMode === "raw" ? (
        <section className="raw-transcript-box">
          <strong>Raw patient transcript</strong>
          <p>{handover.rawTranscript}</p>
        </section>
      ) : (
        <>
          <div className="sbar-grid">
            <section>
              <strong>Situation</strong>
              <p>{sbar.situation}</p>
            </section>

            <section>
              <strong>Background</strong>
              <p>{sbar.background}</p>
            </section>

            <section>
              <strong>Assessment</strong>
              <p>{sbar.assessment}</p>
            </section>

            <section>
              <strong>Recommendation</strong>
              <p>{sbar.recommendation}</p>
            </section>
          </div>

          <div className="badge-row">
            {sbar.redFlags.map((flag) => (
              <RedFlagBadge key={flag} label={flag} />
            ))}
          </div>
        </>
      )}

      {doctorView && (
        <div className="timeline-box">
          <strong>Timeline</strong>

          <div className="timeline-list">
            {timeline.map((item) => (
              <div key={item.label} className={item.time ? "done" : "pending"}>
                <span>{formatTime(item.time)}</span>
                <p>{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="button-row">
        {onAcknowledge && handover.status !== "acknowledged" && (
          <button
            className="primary-button"
            type="button"
            onClick={() => onAcknowledge(handover.id)}
          >
            Acknowledge
          </button>
        )}

        {onArchive && (
          <button
            className="secondary-button"
            type="button"
            onClick={() => onArchive(handover.id)}
          >
            Archive
          </button>
        )}
      </div>
    </article>
  );
}