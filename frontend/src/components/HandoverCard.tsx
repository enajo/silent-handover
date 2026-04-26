import { Handover } from "../types/handover";
import RedFlagBadge from "./RedFlagBadge";

interface HandoverCardProps {
  handover: Handover;
  selectable?: boolean;
  selected?: boolean;
  onSelect?: (id: number, selected: boolean) => void;
  onArchive?: (id: number) => void;
  onAcknowledge?: (id: number) => void;
}

export default function HandoverCard({
  handover,
  selectable = false,
  selected = false,
  onSelect,
  onArchive,
  onAcknowledge
}: HandoverCardProps) {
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

      <div className="sbar-grid">
        <section>
          <strong>Situation</strong>
          <p>{handover.situation}</p>
        </section>

        <section>
          <strong>Background</strong>
          <p>{handover.background}</p>
        </section>

        <section>
          <strong>Assessment</strong>
          <p>{handover.assessment}</p>
        </section>

        <section>
          <strong>Recommendation</strong>
          <p>{handover.recommendation}</p>
        </section>
      </div>

      <div className="badge-row">
        {handover.redFlags.map((flag) => (
          <RedFlagBadge key={flag} label={flag} />
        ))}
      </div>

      <div className="button-row">
        {onAcknowledge && handover.status !== "acknowledged" && (
          <button className="primary-button" type="button" onClick={() => onAcknowledge(handover.id)}>
            Acknowledge
          </button>
        )}

        {onArchive && (
          <button className="secondary-button" type="button" onClick={() => onArchive(handover.id)}>
            Archive
          </button>
        )}
      </div>
    </article>
  );
}