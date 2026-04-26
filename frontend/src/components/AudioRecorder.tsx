import { useRef, useState } from "react";

interface AudioRecorderProps {
  onRecordingComplete: (audioBlob: Blob) => void;
}

export default function AudioRecorder({ onRecordingComplete }: AudioRecorderProps) {
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const [isRecording, setIsRecording] = useState(false);
  const [error, setError] = useState("");

  async function startRecording() {
    try {
      setError("");
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        const audioBlob = new Blob(chunksRef.current, { type: "audio/webm" });
        onRecordingComplete(audioBlob);

        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
    } catch {
      setError("Microphone access failed. Please allow microphone permission.");
    }
  }

  function stopRecording() {
    mediaRecorderRef.current?.stop();
    setIsRecording(false);
  }

  return (
    <div className="audio-recorder">
      <div className="button-row">
        {!isRecording ? (
          <button className="primary-button" type="button" onClick={startRecording}>
            Start Recording
          </button>
        ) : (
          <button className="danger-button" type="button" onClick={stopRecording}>
            Stop Recording
          </button>
        )}
      </div>

      {isRecording && <p className="recording-indicator">Recording patient audio…</p>}
      {error && <p className="error-text">{error}</p>}
    </div>
  );
}