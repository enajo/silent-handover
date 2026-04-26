interface LanguageSelectorProps {
  value: string;
  onChange: (value: string) => void;
}

const languages = [
  { code: "en", label: "English" },
  { code: "de", label: "German" },
  { code: "tr", label: "Turkish" },
  { code: "ar", label: "Arabic" }
];

export default function LanguageSelector({ value, onChange }: LanguageSelectorProps) {
  return (
    <label className="form-field">
      <span>Patient language</span>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {languages.map((language) => (
          <option key={language.code} value={language.code}>
            {language.label}
          </option>
        ))}
      </select>
    </label>
  );
}