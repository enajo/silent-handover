import { useState } from "react";
import AudioRecorder from "../components/AudioRecorder";
import LanguageSelector from "../components/LanguageSelector";
import TranscriptEditor from "../components/TranscriptEditor";
import { transcribeAudio } from "../api/transcribeApi";
import { generateSBAR } from "../api/sbarApi";

interface NurseIntakeProps {
  onGoToReview: () => void;
}

export default function NurseIntake({ onGoToReview }: NurseIntakeProps) {
  const [language, setLanguage] = useState("en");
  const [patientCode, setPatientCode] = useState(`CP-${Date.now().toString().slice(-5)}`);
  const [transcript, setTranscript] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleRecordingComplete(audioBlob: Blob) {
    try {
      setLoading(true);
      setMessage("Transcribing audio...");
      const text = await transcribeAudio(audioBlob, language);
      setTranscript(text);
      setMessage("Transcript generated. Please review before continuing.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Transcription failed.");
    } finally {
      setLoading(false);
    }
  }

  async function handleGenerateSBAR() {
    try {
      setLoading(true);
      setMessage("Generating SBAR...");

      const sbar = await generateSBAR(transcript);

      sessionStorage.setItem(
        "silent-handover-draft",
        JSON.stringify({ patientCode, language, transcript, sbar })
      );

      onGoToReview();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Failed to generate SBAR.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="nurse-intake-card">
      <div className="nurse-intake-header">
        <h2>Nurse Intake</h2>
        <p>
          Record or type the patient interaction, then generate an editable SBAR
          handover.
        </p>
      </div>

      <div className="nurse-form-grid">
        <label className="form-field">
          <span>Patient code</span>
          <input
            value={patientCode}
            onChange={(event) => setPatientCode(event.target.value)}
          />
        </label>

        <LanguageSelector value={language} onChange={setLanguage} />
      </div>

      <div className="record-panel">
        <div className="record-top">
          <div className="record-info">
            <div className="record-icon">🎙️</div>

            <div>
              <h3>Record patient interaction</h3>
              <p>
                Press the button to start recording the patient’s explanation.
                Speak clearly and at a normal pace.
              </p>
            </div>
          </div>

          <AudioRecorder onRecordingComplete={handleRecordingComplete} />
        </div>

        <div className="audio-wave" />
      </div>

      <div className="transcript-area">
        <TranscriptEditor value={transcript} onChange={setTranscript} />
      </div>

      <div className="nurse-action-row">
        <button
          className="primary-button generate-button"
          type="button"
          disabled={loading || !transcript.trim()}
          onClick={handleGenerateSBAR}
        >
          ✨ Generate SBAR
        </button>

        <p>🛡️ Review your transcript before generating the SBAR handover.</p>
      </div>

      {message && <p className="status-banner">ℹ️ {message}</p>}
    </section>
  );
}