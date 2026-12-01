const COLORS = ["#4a7fc1", "#d9714a", "#3f9b6b", "#d9a441", "#c97b9a", "#6b6f7a"];

export default function Donut({ items = [], centerLabel = "PRODUCTS" }) {
  const total = items.reduce((s, i) => s + Number(i.value), 0);
  if (!total) return <p style={{ color: "#777" }}>No data yet.</p>;

  let acc = 0;
  const stops = items
    .map((it, idx) => {
      const start = (acc / total) * 100;
      acc += Number(it.value);
      const end = (acc / total) * 100;
      return `${COLORS[idx % COLORS.length]} ${start}% ${end}%`;
    })
    .join(", ");

  return (
    <div>
      <div
        style={{
          width: 180, height: 180, borderRadius: "50%", margin: "0 auto",
          background: `conic-gradient(${stops})`,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}
      >
        <div
          style={{
            width: 112, height: 112, borderRadius: "50%", background: "#fff",
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          }}
        >
          <strong style={{ fontSize: 22 }}>{total.toLocaleString()}</strong>
          <small style={{ color: "#777" }}>{centerLabel}</small>
        </div>
      </div>

      <div style={{ marginTop: 16, fontSize: 14 }}>
        {items.map((it, idx) => (
          <div key={`${it.label}-${idx}`} style={{ display: "flex", alignItems: "center", margin: "4px 0" }}>
            <span style={{ width: 10, height: 10, borderRadius: "50%", background: COLORS[idx % COLORS.length], marginRight: 8 }} />
            <span style={{ flex: 1, textAlign: "left" }}>{it.label}</span>
            <strong style={{ width: 50, textAlign: "right" }}>{Number(it.value).toLocaleString()}</strong>
            <span style={{ width: 50, textAlign: "right", color: "#777" }}>
              {Math.round((Number(it.value) / total) * 100)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
