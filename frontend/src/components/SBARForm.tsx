import { SBARResult } from "../types/handover";
import RedFlagBadge from "./RedFlagBadge";

interface SBARFormProps {
  value: SBARResult;
  onChange: (value: SBARResult) => void;
}

export default function SBARForm({ value, onChange }: SBARFormProps) {
  function updateField(field: keyof SBARResult, nextValue: string) {
    onChange({
      ...value,
      [field]: nextValue
    });
  }

  function updateRedFlags(nextValue: string) {
    onChange({
      ...value,
      redFlags: nextValue
        .split(",")
        .map((flag) => flag.trim())
        .filter(Boolean)
    });
  }

  return (
    <div className="sbar-form">
      <label className="form-field">
        <span>Situation</span>
        <textarea
          value={value.situation}
          rows={3}
          onChange={(event) => updateField("situation", event.target.value)}
        />
      </label>

      <label className="form-field">
        <span>Background</span>
        <textarea
          value={value.background}
          rows={3}
          onChange={(event) => updateField("background", event.target.value)}
        />
      </label>

      <label className="form-field">
        <span>Assessment</span>
        <textarea
          value={value.assessment}
          rows={3}
          onChange={(event) => updateField("assessment", event.target.value)}
        />
      </label>

      <label className="form-field">
        <span>Recommendation</span>
        <textarea
          value={value.recommendation}
          rows={3}
          onChange={(event) => updateField("recommendation", event.target.value)}
        />
      </label>

      <label className="form-field">
        <span>Red flags, comma-separated</span>
        <input
          value={value.redFlags.join(", ")}
          onChange={(event) => updateRedFlags(event.target.value)}
          placeholder="chest pain, shortness of breath, radiating pain"
        />
      </label>

      <div className="badge-row">
        {value.redFlags.map((flag) => (
          <RedFlagBadge key={flag} label={flag} />
        ))}
      </div>
    </div>
  );
}