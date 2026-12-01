export default function ConfirmModal({ open, title, message, confirmText = "Delete", onConfirm, onCancel }) {
  if (!open) return null;

  return (
    <div
      onClick={onCancel}
      style={{
        position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)",
        display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ background: "#fff", padding: 24, borderRadius: 8, width: 340, textAlign: "center" }}
      >
        <h3>{title}</h3>
        <p>{message}</p>
        <button onClick={onCancel}>Cancel</button>
        <button
          onClick={onConfirm}
          style={{ marginLeft: 12, background: "#d9534f", color: "#fff", border: 0, padding: "6px 14px", cursor: "pointer" }}
        >
          {confirmText}
        </button>
      </div>
    </div>
  );
}

