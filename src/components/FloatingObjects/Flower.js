const OUTER = [0, 45, 90, 135, 180, 225, 270, 315];
const INNER = [22, 67, 112, 157, 202, 247, 292, 337];

export default function Flower() {
  return (
    <svg width="132" height="190" viewBox="0 0 130 190" aria-hidden="true">
      <path d="M65 188C62 150 70 120 65 78" fill="none" stroke="#3f7a6a" strokeWidth="4" strokeLinecap="round" />
      <path d="M65 152C40 150 28 132 26 118C46 118 62 132 65 152Z" fill="#3f7a6a" />
      <path d="M65 134C90 132 102 114 104 100C84 100 68 114 65 134Z" fill="#5aa08c" />
      {OUTER.map((a) => (
        <ellipse key={a} cx="65" cy="40" rx="11" ry="24" fill="#d99a3d" transform={`rotate(${a} 65 64)`} />
      ))}
      {INNER.map((a) => (
        <ellipse key={a} cx="65" cy="48" rx="8" ry="16" fill="#f0c27a" transform={`rotate(${a} 65 64)`} />
      ))}
      <circle cx="65" cy="64" r="12" fill="#17294a" />
      <circle cx="65" cy="64" r="5" fill="#d99a3d" />
    </svg>
  );
}
