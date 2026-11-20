export default function Laptop() {
  return (
    <svg width="270" height="162" viewBox="0 0 270 162" aria-hidden="true">
      <rect x="40" y="6" width="190" height="122" rx="8" fill="#0f1d38" />
      <rect x="50" y="16" width="170" height="102" rx="3" fill="#dbe6f3" />
      <rect x="50" y="16" width="170" height="12" fill="#2f5d8a" />
      <circle cx="58" cy="22" r="2.4" fill="#d99a3d" />
      <circle cx="66" cy="22" r="2.4" fill="#f4ecdc" />
      <circle cx="74" cy="22" r="2.4" fill="#c9d8ea" />
      <rect x="60" y="38" width="60" height="8" fill="#17294a" />
      <rect x="60" y="52" width="48" height="5" fill="#8aa6c6" />
      <rect x="60" y="61" width="54" height="5" fill="#8aa6c6" />
      <rect x="60" y="74" width="26" height="9" rx="4" fill="#d99a3d" />
      <rect x="132" y="38" width="78" height="46" rx="3" fill="#17294a" />
      <circle cx="188" cy="55" r="8" fill="#d99a3d" />
      <path d="M132 84 L152 62 L168 76 L186 64 L210 84Z" fill="#2f5d8a" />
      {[60, 112, 164].map((x) => (
        <rect key={x} x={x} y="92" width="44" height="18" fill="#fff" />
      ))}
      <path d="M14 128H256L270 148H0Z" fill="#c9d8ea" />
      <rect x="0" y="148" width="270" height="9" rx="4" fill="#8aa6c6" />
      <rect x="40" y="133" width="190" height="9" rx="2" fill="#aec3dc" />
      <rect x="108" y="148" width="54" height="4" rx="2" fill="#6b88ab" />
    </svg>
  );
}
