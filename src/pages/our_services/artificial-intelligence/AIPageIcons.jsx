const stroke = { stroke: "currentColor", strokeWidth: 1.5, fill: "none" };

export const ExpertiseIcon = ({ name, className = "w-7 h-7" }) => {
  const icons = {
    chatbot: (
      <svg viewBox="0 0 32 32" className={className} aria-hidden>
        <rect x="4" y="6" width="24" height="16" rx="3" {...stroke} />
        <path d="M10 26l4-3h4l4 3" {...stroke} strokeLinejoin="round" />
        <circle cx="11" cy="14" r="1" fill="currentColor" />
        <circle cx="16" cy="14" r="1" fill="currentColor" />
        <circle cx="21" cy="14" r="1" fill="currentColor" />
      </svg>
    ),
    analytics: (
      <svg viewBox="0 0 32 32" className={className} aria-hidden>
        <path d="M6 24V12l6 8 5-10 9 14" {...stroke} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    vision: (
      <svg viewBox="0 0 32 32" className={className} aria-hidden>
        <path d="M4 16s6-9 12-9 12 9 12 9-6 9-12 9S4 16 4 16z" {...stroke} />
        <circle cx="16" cy="16" r="3.5" {...stroke} />
      </svg>
    ),
    nlp: (
      <svg viewBox="0 0 32 32" className={className} aria-hidden>
        <path d="M6 10h20M6 16h14M6 22h10" {...stroke} strokeLinecap="round" />
        <circle cx="24" cy="22" r="3" {...stroke} />
      </svg>
    ),
    rpa: (
      <svg viewBox="0 0 32 32" className={className} aria-hidden>
        <rect x="9" y="6" width="14" height="20" rx="2" {...stroke} />
        <path d="M13 12h6M13 16h6M13 20h4" {...stroke} strokeLinecap="round" />
      </svg>
    ),
    ecommerce: (
      <svg viewBox="0 0 32 32" className={className} aria-hidden>
        <path d="M8 10h4l2 4h12l-3 12H12L8 10z" {...stroke} strokeLinejoin="round" />
        <circle cx="13" cy="24" r="1.5" fill="currentColor" />
        <circle cx="21" cy="24" r="1.5" fill="currentColor" />
      </svg>
    ),
  };
  return icons[name] ?? null;
};

const nodes = [
  [200, 200],
  [200, 90],
  [295, 145],
  [295, 255],
  [200, 310],
  [105, 255],
  [105, 145],
];

export const NeuralMesh = ({ className = "" }) => (
  <svg
    viewBox="0 0 400 400"
    className={className}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden
  >
    <defs>
      <linearGradient id="aiLine" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#184a88" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.35" />
      </linearGradient>
    </defs>
    <circle cx="200" cy="200" r="130" stroke="url(#aiLine)" strokeWidth="0.5" opacity="0.35" />
    <circle cx="200" cy="200" r="85" stroke="url(#aiLine)" strokeWidth="0.5" opacity="0.25" />
    {nodes.slice(1).map(([x, y]) => (
      <line key={`c-${x}-${y}`} x1="200" y1="200" x2={x} y2={y} stroke="url(#aiLine)" strokeWidth="0.6" />
    ))}
    {nodes.slice(1).map(([x, y], i, arr) => {
      const next = arr[(i + 1) % arr.length];
      return (
        <line
          key={`r-${x}-${y}`}
          x1={x}
          y1={y}
          x2={next[0]}
          y2={next[1]}
          stroke="url(#aiLine)"
          strokeWidth="0.4"
          opacity="0.5"
        />
      );
    })}
    {nodes.map(([x, y], i) => (
      <circle
        key={`n-${i}`}
        cx={x}
        cy={y}
        r={i === 0 ? 10 : 7}
        fill="#184a88"
        fillOpacity={i === 0 ? 0.15 : 0.08}
        stroke="#184a88"
        strokeWidth="1"
        strokeOpacity="0.4"
      />
    ))}
  </svg>
);
