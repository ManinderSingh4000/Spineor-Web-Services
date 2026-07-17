const TrainingIllustration = ({ className = "" }) => (
  <svg
    viewBox="0 0 400 420"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden
  >
    <defs>
      <linearGradient id="phoneGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#38bdf8" />
        <stop offset="100%" stopColor="#184a88" />
      </linearGradient>
      <linearGradient id="screenGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#f8fafc" />
        <stop offset="100%" stopColor="#eef6ff" />
      </linearGradient>
    </defs>

    {/* Hand silhouette */}
    <path
      d="M48 280c20-40 55-70 95-85 8-3 18-2 24 4 6 6 4 14-2 20-25 28-42 62-48 98-4 28 2 55 18 76 14 18 32 30 52 34-8 22-28 40-52 48-30 10-64 8-92-6-38-18-72-48-95-78z"
      fill="#e2e8f0"
      opacity="0.9"
    />

    {/* Phone frame */}
    <rect x="118" y="72" width="200" height="340" rx="28" fill="url(#phoneGrad)" />
    <rect x="128" y="88" width="180" height="308" rx="20" fill="url(#screenGrad)" />

    {/* Notch */}
    <rect x="178" y="96" width="80" height="10" rx="5" fill="#0c1222" opacity="0.15" />

    {/* Lesson screen */}
    <rect x="148" y="128" width="88" height="56" rx="8" fill="#184a88" opacity="0.12" />
    <rect x="156" y="136" width="72" height="40" rx="6" fill="#184a88" />
    <text x="192" y="160" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">
      LESSON
    </text>

    {/* Mentor */}
    <circle cx="268" cy="168" r="22" fill="#fcd34d" />
    <rect x="252" y="188" width="32" height="48" rx="8" fill="#184a88" />
    <rect x="258" y="200" width="20" height="6" rx="2" fill="white" opacity="0.4" />

    {/* Student */}
    <circle cx="188" cy="248" r="18" fill="#fda4af" />
    <rect x="174" y="264" width="28" height="40" rx="6" fill="#64748b" />
    <rect x="168" y="288" width="40" height="8" rx="4" fill="#94a3b8" />
    <rect x="176" y="276" width="24" height="14" rx="3" fill="#0c1222" opacity="0.2" />

    {/* Speech bubble */}
    <path
      d="M300 108c28 0 50 18 50 40s-22 40-50 40c-6 0-12-1-17-3l-18 12 6-20c-14-10-22-24-22-29 0-22 22-40 51-40z"
      fill="#34d399"
      opacity="0.85"
    />

    {/* Floating UI chips */}
    <rect x="72" y="140" width="56" height="28" rx="14" fill="white" stroke="#184a88" strokeWidth="1.5" opacity="0.95" />
    <circle cx="88" cy="154" r="6" fill="#22c55e" />
    <rect x="98" y="148" width="22" height="4" rx="2" fill="#cbd5e1" />
    <rect x="98" y="156" width="16" height="3" rx="1.5" fill="#e2e8f0" />

    <rect x="310" y="300" width="64" height="32" rx="16" fill="white" stroke="#38bdf8" strokeWidth="1.5" />
    <rect x="322" y="312" width="40" height="4" rx="2" fill="#184a88" opacity="0.3" />
    <rect x="322" y="320" width="28" height="3" rx="1.5" fill="#94a3b8" opacity="0.5" />
  </svg>
);

export default TrainingIllustration;
