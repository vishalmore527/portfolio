export default function Background() {
  return (
    <div className="bg-art" aria-hidden="true">
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="hot" gradientUnits="userSpaceOnUse" x1="0" y1="640" x2="470" y2="330">
            <stop offset="0" stopColor="#a855c9" stopOpacity="0" />
            <stop offset="0.55" stopColor="#ff3d7f" />
            <stop offset="1" stopColor="#a855c9" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="hot2" gradientUnits="userSpaceOnUse" x1="880" y1="900" x2="1440" y2="520">
            <stop offset="0" stopColor="#a855c9" stopOpacity="0" />
            <stop offset="0.5" stopColor="#ff3d7f" />
            <stop offset="1" stopColor="#a855c9" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon points="0,0 560,0 0,430" fill="#1c1322" opacity="0.7" />
        <polygon points="1440,0 1440,520 960,0" fill="#2a0a11" opacity="0.6" />
        <polygon points="0,900 660,900 0,560" fill="#211720" opacity="0.8" />
        <polygon points="1440,900 1440,430 880,900" fill="#411d2b" opacity="0.4" />
        <g fill="none" strokeLinecap="round">
          <line x1="0" y1="640" x2="470" y2="330" stroke="url(#hot)" strokeWidth="2" />
          <line x1="880" y1="900" x2="1440" y2="520" stroke="url(#hot2)" strokeWidth="2" />
          <line x1="960" y1="0" x2="1440" y2="440" stroke="#a855c9" strokeOpacity="0.45" strokeWidth="1" />
          <line x1="220" y1="0" x2="760" y2="520" stroke="#a855c9" strokeOpacity="0.25" strokeWidth="1" />
          <line x1="0" y1="300" x2="300" y2="0" stroke="#a855c9" strokeOpacity="0.25" strokeWidth="1" />
        </g>
      </svg>
    </div>
  );
}