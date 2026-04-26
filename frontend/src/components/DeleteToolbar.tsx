interface DeleteToolbarProps {
  selectedCount: number;
  onArchiveSelected: () => void;
  onClearHistory: () => void;
}

export default function DeleteToolbar({
  selectedCount,
  onArchiveSelected,
  onClearHistory
}: DeleteToolbarProps) {
  return (
    <div className="delete-toolbar">
      <span>{selectedCount} selected</span>

      <div className="button-row">
        <button
          className="secondary-button"
          type="button"
          disabled={selectedCount === 0}
          onClick={onArchiveSelected}
        >
          Archive Selected
        </button>

        <button className="danger-button" type="button" onClick={onClearHistory}>
          Clear History
        </button>
      </div>
    </div>
  );
}