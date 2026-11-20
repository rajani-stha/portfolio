import "./Desk.css";

// Layered cut-paper landscape. Each layer is a shadow shape under a coloured shape.
const LAYERS = [
  { d: "M0 520C250 440 450 600 800 520S1350 430 1600 520V900H0Z", fill: "#243f6e", dy: 12 },
  { d: "M0 650C300 580 560 720 900 650S1400 590 1600 660V900H0Z", fill: "#2f5a8c", dy: 14 },
  { d: "M0 790C350 740 650 840 1000 790S1450 750 1600 800V900H0Z", fill: "#c9d8ea", dy: 14 },
];

export default function Desk({ children }) {
  return (
    <div className="desk">
      <svg
        className="desk__paper"
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect width="1600" height="900" fill="#1a2f55" />
        <circle cx="1370" cy="170" r="96" fill="#b9772a" />
        <circle cx="1370" cy="170" r="78" fill="#d99a3d" />
        <circle cx="1370" cy="170" r="52" fill="#e8b25a" />
        {LAYERS.map((l) => (
          <g key={l.fill}>
            <path d={l.d} fill="#0b1730" opacity=".5" transform={`translate(0 ${l.dy})`} />
            <path d={l.d} fill={l.fill} />
          </g>
        ))}
      </svg>
      <div className="desk__vignette" />
      {children}
    </div>
  );
}
