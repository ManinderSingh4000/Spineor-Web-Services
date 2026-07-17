const svg = "w-full h-full";

export const PlatformIcon = ({ name }) => {
  const icons = {
    ios: (
      <svg viewBox="0 0 32 32" className={svg} aria-hidden>
        <path fill="#0c1222" d="M22 17.5c-.1-2.5 2-3.7 2.1-3.8-1.1-1.6-2.9-1.8-3.5-1.8-1.5-.2-2.9.9-3.7.9-.8 0-2-.9-3.3-.8-1.7 0-3.3 1-4.2 2.5-1.8 3.1-.5 7.7 1.3 10.2.9 1.3 1.9 2.7 3.3 2.6 1.3-.1 1.8-.8 3.4-.8s2 .8 3.3.8c1.4 0 2.2-1.2 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9-.1 0-2.7-1-2.7-4zM19.2 6.8c.7-.9 1.2-2.1 1.1-3.3-1.1 0-2.4.7-3.2 1.6-.7.8-1.3 2-1.1 3.2 1.2.1 2.5-.6 3.2-1.5z" />
      </svg>
    ),
    android: (
      <svg viewBox="0 0 32 32" className={svg} aria-hidden>
        <path fill="#3DDC84" d="M8 14l-2-3.5 1.2-.7L8.8 12H23l1.6-2.2 1.2.7L24 14v10H8V14zm2 8h2v-6h-2v6zm4 0h2v-6h-2v6zm4 0h2v-6h-2v6z" />
        <circle cx="12" cy="11" r="1" fill="#3DDC84" />
        <circle cx="20" cy="11" r="1" fill="#3DDC84" />
      </svg>
    ),
    native: (
      <svg viewBox="0 0 32 32" className={svg} aria-hidden>
        <rect x="10" y="4" width="12" height="24" rx="2" stroke="#184a88" strokeWidth="1.5" fill="#eef6ff" />
        <path d="M14 24h4" stroke="#184a88" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M6 10h4M22 10h4" stroke="#184a88" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    hybrid: (
      <svg viewBox="0 0 32 32" className={svg} aria-hidden>
        <rect x="8" y="6" width="10" height="20" rx="2" stroke="#184a88" strokeWidth="1.5" fill="none" />
        <rect x="14" y="6" width="10" height="20" rx="2" stroke="#38bdf8" strokeWidth="1.5" fill="none" />
        <path d="M18 16h-2" stroke="#184a88" strokeWidth="1.5" />
      </svg>
    ),
    flutter: (
      <svg viewBox="0 0 32 32" className={svg} aria-hidden>
        <path fill="#54C5F8" d="M6 6l10 10-4 4 4 6-6-6 4-4-6-6z" />
        <path fill="#01579B" d="M16 16l10 10H16l-4-4 4-6z" opacity="0.85" />
      </svg>
    ),
    ionic: (
      <svg viewBox="0 0 32 32" className={svg} aria-hidden>
        <circle cx="16" cy="16" r="10" fill="#3880FF" fillOpacity="0.2" stroke="#3880FF" strokeWidth="1.5" />
        <circle cx="16" cy="16" r="4" fill="#3880FF" />
        <ellipse cx="16" cy="16" rx="10" ry="4" stroke="#3880FF" strokeWidth="1" fill="none" />
      </svg>
    ),
  };
  return icons[name] ?? null;
};

export const WayWeWorkIcon = ({ name }) => {
  const stroke = { stroke: "currentColor", strokeWidth: 1.5, fill: "none" };
  const icons = {
    objectives: (
      <svg viewBox="0 0 32 32" className={svg} aria-hidden>
        <circle cx="16" cy="16" r="10" {...stroke} />
        <circle cx="16" cy="16" r="4" {...stroke} />
        <path d="M16 6v4M16 22v4M6 16h4M22 16h4" {...stroke} strokeLinecap="round" />
      </svg>
    ),
    design: (
      <svg viewBox="0 0 32 32" className={svg} aria-hidden>
        <rect x="6" y="8" width="20" height="16" rx="2" {...stroke} />
        <path d="M6 14h20" {...stroke} />
        <circle cx="11" cy="20" r="1.5" fill="currentColor" />
      </svg>
    ),
    coding: (
      <svg viewBox="0 0 32 32" className={svg} aria-hidden>
        <path d="M10 12l-4 4 4 4M22 12l4 4-4 4M18 8l-4 16" {...stroke} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    agile: (
      <svg viewBox="0 0 32 32" className={svg} aria-hidden>
        <path d="M8 20c4-8 12-8 16 0" {...stroke} strokeLinecap="round" />
        <path d="M12 20l-2 4M20 20l2 4" {...stroke} strokeLinecap="round" />
        <circle cx="16" cy="12" r="3" {...stroke} />
      </svg>
    ),
    qa: (
      <svg viewBox="0 0 32 32" className={svg} aria-hidden>
        <path d="M8 16l4 4 12-12" {...stroke} strokeLinecap="round" strokeLinejoin="round" />
        <rect x="6" y="6" width="20" height="20" rx="3" {...stroke} />
      </svg>
    ),
    support: (
      <svg viewBox="0 0 32 32" className={svg} aria-hidden>
        <path d="M16 6a8 8 0 018 8v2a3 3 0 01-3 3h-1v3h-4v-3h-1a3 3 0 01-3-3v-2a8 8 0 018-8z" {...stroke} />
        <path d="M12 26h8" {...stroke} strokeLinecap="round" />
      </svg>
    ),
  };
  return icons[name] ?? null;
};

export const MobileHeroGraphic = ({ className = "" }) => (
  <svg viewBox="0 0 400 360" className={className} fill="none" aria-hidden>
    <defs>
      <linearGradient id="mobGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#184a88" stopOpacity="0.5" />
        <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.35" />
      </linearGradient>
    </defs>
    <rect x="140" y="40" width="120" height="220" rx="18" stroke="url(#mobGrad)" strokeWidth="2" fill="#eef6ff" fillOpacity="0.5" />
    <rect x="155" y="60" width="90" height="160" rx="4" fill="white" fillOpacity="0.8" stroke="#184a88" strokeWidth="0.5" strokeOpacity="0.3" />
    <path d="M165 90h70M165 110h50M165 130h60M165 150h40" stroke="#184a88" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.25" />
    <path d="M165 175l15 12 25-30" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="168" y="55" width="44" height="6" rx="3" fill="#184a88" fillOpacity="0.15" />
    <circle cx="200" cy="268" r="8" stroke="#184a88" strokeWidth="1.5" strokeOpacity="0.4" />
    <rect x="60" y="120" width="56" height="56" rx="12" stroke="url(#mobGrad)" strokeWidth="1.5" fill="white" fillOpacity="0.6" />
    <path d="M78 148l12 12 20-24" stroke="#184a88" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="284" y="100" width="56" height="56" rx="12" stroke="url(#mobGrad)" strokeWidth="1.5" fill="white" fillOpacity="0.6" />
    <path d="M296 128h8M300 124v8" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
    <path d="M312 128l8-8M312 128l8 8M312 128H304" stroke="#184a88" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
