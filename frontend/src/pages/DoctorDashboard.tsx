import { useEffect, useState } from "react";
import HandoverCard from "../components/HandoverCard";
import { acknowledgeHandover, getDoctorHistory } from "../api/handoverApi";
import { listenForNewHandovers } from "../sockets/doctorSocket";
import { Handover } from "../types/handover";

export default function DoctorDashboard() {
  const [handovers, setHandovers] = useState<Handover[]>([]);
  const [message, setMessage] = useState("Waiting for live handovers...");

  useEffect(() => {
    getDoctorHistory()
      .then(setHandovers)
      .catch(() => setMessage("Failed to load doctor dashboard."));

    const cleanup = listenForNewHandovers((handover) => {
      setHandovers((current) => [handover, ...current]);
      setMessage("New handover received.");
    });

    return cleanup;
  }, []);

  async function handleAcknowledge(id: number) {
    try {
      const updated = await acknowledgeHandover(id);

      setHandovers((current) =>
        current.map((handover) => (handover.id === id ? updated : handover))
      );

      setMessage("Handover acknowledged.");
    } catch {
      setMessage("Failed to acknowledge handover.");
    }
  }

  const acknowledgedCount = handovers.filter(
    (handover) => handover.status === "acknowledged"
  ).length;

  const pendingCount = handovers.length - acknowledgedCount;

  return (
    <section className="page-card doctor-dashboard-page">
      <div className="page-hero">
        <div>
          <h2>Doctor Dashboard</h2>
          <p>Live approved handovers from the nurse appear here in real time.</p>
        </div>
      </div>

      <div className="history-stats">
        <div className="meta-card">
          <span>Live handovers</span>
          <strong>{handovers.length}</strong>
        </div>

        <div className="meta-card">
          <span>Pending review</span>
          <strong>{pendingCount}</strong>
        </div>

        <div className="meta-card">
          <span>Acknowledged</span>
          <strong>{acknowledgedCount}</strong>
        </div>
      </div>

      <p className="status-banner">ℹ️ {message}</p>

      {handovers.length === 0 ? (
        <div className="empty-state">
          <span>🩺</span>
          <h3>No live handovers yet</h3>
          <p>Verified SBAR summaries will appear here as soon as nurses send them.</p>
        </div>
      ) : (
        <div className="history-list">
          {handovers.map((handover) => (
            <HandoverCard
              key={handover.id}
              handover={handover}
              onAcknowledge={handleAcknowledge}
              doctorView
            />
          ))}
        </div>
      )}
    </section>
  );
}