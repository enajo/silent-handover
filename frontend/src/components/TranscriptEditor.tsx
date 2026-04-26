interface TranscriptEditorProps {
  value: string;
  onChange: (value: string) => void;
}

export default function TranscriptEditor({ value, onChange }: TranscriptEditorProps) {
  return (
    <label className="form-field">
      <span>Transcript</span>
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={8}
        placeholder="Generated transcript will appear here. Nurse can edit before creating SBAR."
      />
    </label>
  );
}