import { useEffect, useState } from "react";
import DeleteToolbar from "../components/DeleteToolbar";
import HandoverCard from "../components/HandoverCard";
import {
  archiveHandover,
  archiveManyHandovers,
  clearHistory,
  getDoctorHistory
} from "../api/handoverApi";
import { Handover } from "../types/handover";

export default function DoctorHistory() {
  const [handovers, setHandovers] = useState<Handover[]>([]);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [message, setMessage] = useState("");

  async function loadHistory() {
    try {
      const data = await getDoctorHistory();
      setHandovers(data);
    } catch {
      setMessage("Failed to load doctor history.");
    }
  }

  useEffect(() => {
    loadHistory();
  }, []);

  function handleSelect(id: number, selected: boolean) {
    setSelectedIds((current) =>
      selected ? [...current, id] : current.filter((selectedId) => selectedId !== id)
    );
  }

  async function handleArchive(id: number) {
    await archiveHandover(id, "doctor");
    await loadHistory();
  }

  async function handleArchiveSelected() {
    await archiveManyHandovers(selectedIds, "doctor");
    setSelectedIds([]);
    await loadHistory();
  }

  async function handleClearHistory() {
    await clearHistory("doctor");
    setSelectedIds([]);
    await loadHistory();
  }

  return (
    <section className="page-card history-page">
      <div className="page-hero">
        <div>
          <h2>Doctor History</h2>
          <p>Review received handovers from the doctor side.</p>
        </div>
      </div>

      <div className="history-stats">
        <div className="meta-card">
          <span>Total received</span>
          <strong>{handovers.length}</strong>
        </div>

        <div className="meta-card">
          <span>Selected</span>
          <strong>{selectedIds.length}</strong>
        </div>

        <div className="meta-card">
          <span>Status</span>
          <strong>{handovers.length > 0 ? "Active" : "Empty"}</strong>
        </div>
      </div>

      <DeleteToolbar
        selectedCount={selectedIds.length}
        onArchiveSelected={handleArchiveSelected}
        onClearHistory={handleClearHistory}
      />

      {message && <p className="status-banner">ℹ️ {message}</p>}

      {handovers.length === 0 ? (
        <div className="empty-state">
          <span>📭</span>
          <h3>No doctor history yet</h3>
          <p>Received handovers will appear here after nurses send verified cases.</p>
        </div>
      ) : (
        <div className="history-list">
          {handovers.map((handover) => (
            <HandoverCard
              key={handover.id}
              handover={handover}
              selectable
              selected={selectedIds.includes(handover.id)}
              onSelect={handleSelect}
              onArchive={handleArchive}
              doctorView
            />
          ))}
        </div>
      )}
    </section>
  );
}