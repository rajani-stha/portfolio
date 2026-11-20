export default function Coffee() {
  return (
    <svg width="160" height="160" viewBox="0 0 150 150" aria-hidden="true">
      <ellipse cx="70" cy="132" rx="62" ry="12" fill="#c9d8ea" />
      <ellipse cx="70" cy="128" rx="62" ry="12" fill="#f4ecdc" />
      <path d="M112 70h8a16 16 0 0 1 0 32h-10" fill="none" stroke="#17294a" strokeWidth="8" />
      <path d="M28 60h84v38a30 30 0 0 1-30 30H58a30 30 0 0 1-30-30Z" fill="#17294a" />
      <rect x="28" y="80" width="84" height="8" fill="#d99a3d" />
      <ellipse cx="70" cy="60" rx="42" ry="9" fill="#2f5d8a" />
      <ellipse cx="70" cy="60" rx="36" ry="6.5" fill="#6b4430" />
      <ellipse cx="66" cy="59.5" rx="14" ry="2.6" fill="#d9bfa0" />
      <g className="steam" fill="none" stroke="#f4ecdc" strokeWidth="5" strokeLinecap="round">
        <path d="M52 44q-9-9 0-18t0-16" />
        <path d="M72 44q-9-9 0-18t0-16" style={{ animationDelay: ".25s" }} />
        <path d="M92 44q-9-9 0-18t0-16" style={{ animationDelay: ".5s" }} />
      </g>
    </svg>
  );
}
