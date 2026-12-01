export default function BarList({ items = [], format = (v) => v }) {
  const max = Math.max(...items.map((i) => Number(i.value)), 1);
  return (
    <div>
      {items.map((i, idx) => (
        <div key={`${i.label}-${idx}`} style={{ display: "flex", alignItems: "center", margin: "6px 0", fontSize: 14 }}>
          <span style={{ width: 130, textAlign: "left", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            {i.label}
          </span>
          <div style={{ flex: 1, background: "#eee", height: 14, borderRadius: 7, margin: "0 8px" }}>
            <div style={{ width: `${(Number(i.value) / max) * 100}%`, height: "100%", background: "#5b5fc7", borderRadius: 7 }} />
          </div>
          <span style={{ width: 90, textAlign: "right" }}>{format(i.value)}</span>
        </div>
      ))}
    </div>
  );
}