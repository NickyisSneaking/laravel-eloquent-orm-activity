const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function LineChart({ data = [], format = (v) => v }) {
  if (!data.length) {
    return <p style={{ color: "#777" }}>No orders in the last 12 months yet.</p>;
  }

  const W = 600, H = 240;
  const pad = { l: 56, r: 12, t: 12, b: 28 };
  const max = Math.max(...data.map((d) => d.value), 1);
  const x = (i) =>
    pad.l + (data.length === 1 ? (W - pad.l - pad.r) / 2 : (i / (data.length - 1)) * (W - pad.l - pad.r));
  const y = (v) => pad.t + (1 - v / max) * (H - pad.t - pad.b);
  const base = y(0);

  const points = data.map((d, i) => `${x(i)},${y(d.value)}`).join(" ");
  const area = `${x(0)},${base} ${points} ${x(data.length - 1)},${base}`;
  const ticks = [0, 0.25, 0.5, 0.75, 1];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: "auto" }}>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={pad.l} x2={W - pad.r} y1={y(max * t)} y2={y(max * t)} stroke="#e5e5e5" />
          <text x={pad.l - 6} y={y(max * t) + 4} fontSize="10" textAnchor="end" fill="#777">
            {format(max * t)}
          </text>
        </g>
      ))}
      <polygon points={area} fill="rgba(91,95,199,0.15)" />
      <polyline points={points} fill="none" stroke="#5b5fc7" strokeWidth="2" />
      {data.map((d, i) => (
        <g key={d.month}>
          <circle cx={x(i)} cy={y(d.value)} r="3" fill="#5b5fc7" />
          <text x={x(i)} y={H - 8} fontSize="10" textAnchor="middle" fill="#777">
            {MONTHS[Number(d.month.slice(5, 7)) - 1]}
          </text>
        </g>
      ))}
    </svg>
  );
}
