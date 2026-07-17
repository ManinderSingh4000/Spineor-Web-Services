/** Fixed box so every technology logo renders at the same visual size */
const ICON_BOX = "w-14 h-14";
const svgClass = "w-full h-full";

export const TechStackIcon = ({ name }) => {
  const icons = {
    python: (
      <svg viewBox="0 0 32 32" className={svgClass} aria-hidden>
        <path fill="#3776AB" d="M15.5 2h-5C6.6 2 4 4.6 4 8.5v2.3h11.5V8.5c0-.8.7-1.5 1.5-1.5h2.3V2zm-1.5 3.8a1.1 1.1 0 100 2.2 1.1 1.1 0 000-2.2z" />
        <path fill="#FFD43B" d="M16.5 30h5c3.9 0 6.5-2.6 6.5-6.5v-2.3H16.5v2.3c0 .8-.7 1.5-1.5 1.5h-2.3V30zm1.5-3.8a1.1 1.1 0 100-2.2 1.1 1.1 0 000 2.2z" />
        <path fill="#3776AB" d="M8.5 16.5H2v5c0 3.9 2.6 6.5 6.5 6.5h2.3V16.5H8.5zm3.8 1.5a1.1 1.1 0 11-2.2 0 1.1 1.1 0 012.2 0z" />
        <path fill="#FFD43B" d="M23.5 15.5H30v-5c0-3.9-2.6-6.5-6.5-6.5h-2.3v11.5h2.3zm-3.8-1.5a1.1 1.1 0 10-2.2 0 1.1 1.1 0 002.2 0z" />
      </svg>
    ),
    tensorflow: (
      <svg viewBox="0 0 32 32" className={svgClass} aria-hidden>
        <path fill="#FF6F00" d="M16 4l10 5.5v11L16 26 6 20.5V9.5L16 4z" opacity="0.9" />
        <path fill="#FFA726" d="M16 9l5.5 3v6L16 21l-5.5-3v-6L16 9z" />
      </svg>
    ),
    pytorch: (
      <svg viewBox="0 0 32 32" className={svgClass} aria-hidden>
        <path fill="#EE4C2C" d="M16 6c-1 3-4 5-4 9a4 4 0 108 0c0-4-3-6-4-9z" />
        <circle cx="20" cy="11" r="2.5" fill="#EE4C2C" />
      </svg>
    ),
    opencv: (
      <svg viewBox="0 0 32 32" className={svgClass} aria-hidden>
        <circle cx="16" cy="16" r="12" fill="#128012" fillOpacity="0.15" stroke="#128012" strokeWidth="2" />
        <circle cx="11" cy="14" r="2" fill="#128012" />
        <circle cx="21" cy="14" r="2" fill="#128012" />
        <ellipse cx="16" cy="20" rx="5" ry="3" fill="#128012" fillOpacity="0.3" />
      </svg>
    ),
    sklearn: (
      <svg viewBox="0 0 32 32" className={svgClass} aria-hidden>
        <circle cx="16" cy="16" r="11" fill="#F7931E" fillOpacity="0.2" stroke="#F7931E" strokeWidth="2" />
        <text x="16" y="20" textAnchor="middle" fill="#F7931E" fontSize="9" fontWeight="bold">
          Sk
        </text>
      </svg>
    ),
    pandas: (
      <svg viewBox="0 0 32 32" className={svgClass} aria-hidden>
        <rect x="6" y="8" width="8" height="18" rx="1" fill="#150458" fillOpacity="0.8" />
        <rect x="18" y="6" width="8" height="20" rx="1" fill="#E70488" fillOpacity="0.85" />
      </svg>
    ),
    databricks: (
      <svg viewBox="0 0 32 32" className={svgClass} aria-hidden>
        <path fill="#FF3621" d="M16 4L6 10v6l10 6 10-6v-6L16 4zm0 8L10 14v4l6 4 6-4v-4l-6-2zm0 10l-6-4v4l6 4 6-4v-4l-6 4z" />
      </svg>
    ),
    bigdata: (
      <svg viewBox="0 0 32 32" className={svgClass} aria-hidden>
        <ellipse cx="16" cy="10" rx="10" ry="4" fill="#184a88" fillOpacity="0.2" stroke="#184a88" strokeWidth="1.5" />
        <path d="M6 10v8c0 2.2 4.5 4 10 4s10-1.8 10-4v-8" stroke="#184a88" strokeWidth="1.5" />
        <path d="M6 18v6c0 2.2 4.5 4 10 4s10-1.8 10-4v-6" stroke="#184a88" strokeWidth="1.5" />
      </svg>
    ),
    ml: (
      <svg viewBox="0 0 32 32" className={svgClass} aria-hidden>
        <circle cx="16" cy="16" r="11" stroke="#184a88" strokeWidth="1.5" fill="#e8f2fc" />
        <path d="M10 22l4-8 4 5 4-10" stroke="#184a88" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      </svg>
    ),
    tableau: (
      <svg viewBox="0 0 32 32" className={svgClass} aria-hidden>
        <rect x="8" y="6" width="5" height="20" rx="1" fill="#E97627" />
        <rect x="14" y="12" width="5" height="14" rx="1" fill="#E97627" opacity="0.75" />
        <rect x="20" y="9" width="5" height="17" rx="1" fill="#E97627" opacity="0.55" />
      </svg>
    ),
    grafana: (
      <svg viewBox="0 0 32 32" className={svgClass} aria-hidden>
        <circle cx="16" cy="16" r="11" fill="#F46800" fillOpacity="0.15" />
        <path fill="#F46800" d="M16 8v4l6 10h-4l-2-4-2 4H8l8-12z" />
      </svg>
    ),
    jupyter: (
      <svg viewBox="0 0 32 32" className={svgClass} aria-hidden>
        <circle cx="11" cy="10" r="4" fill="#F37726" />
        <circle cx="21" cy="22" r="4" fill="#616161" />
        <circle cx="21" cy="10" r="2.5" fill="#616161" opacity="0.5" />
        <circle cx="11" cy="22" r="2.5" fill="#F37726" opacity="0.5" />
      </svg>
    ),
    kubernetes: (
      <svg viewBox="0 0 32 32" className={svgClass} aria-hidden>
        <path fill="#326CE5" d="M16 4l10 4v8l-10 4-10-4V8l10-4zm0 10l6 2.5v5L16 24l-6-2.5v-5L16 14z" />
      </svg>
    ),
    azure: (
      <svg viewBox="0 0 32 32" className={svgClass} aria-hidden>
        <path fill="#0089D6" d="M8 22l8-16 8 16H8zm4-6h8l-4-8-4 8z" />
      </svg>
    ),
    aws: (
      <svg viewBox="0 0 32 32" className={svgClass} aria-hidden>
        <path fill="#FF9900" d="M8 20c6 4 10 4 16 0-6-4-10-4-16 0z" />
        <path fill="#232F3E" d="M10 18c4 2.5 8 2.5 12 0" stroke="#232F3E" strokeWidth="1.5" />
      </svg>
    ),
    devops: (
      <svg viewBox="0 0 32 32" className={svgClass} aria-hidden>
        <circle cx="16" cy="16" r="11" stroke="#184a88" strokeWidth="1.5" />
        <path d="M10 16h12M16 10v12" stroke="#184a88" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M20 12l4 4-4 4" stroke="#184a88" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    api: (
      <svg viewBox="0 0 32 32" className={svgClass} aria-hidden>
        <rect x="6" y="10" width="20" height="14" rx="2" stroke="#184a88" strokeWidth="1.5" />
        <path d="M10 16h4M18 16h4M14 20h4" stroke="#184a88" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  };
  const graphic = icons[name] ?? (
    <span className="w-full h-full rounded-lg bg-[#e8f2fc] text-[#184a88] text-sm font-bold flex items-center justify-center">
      ?
    </span>
  );

  return (
    <div
      className={`${ICON_BOX} shrink-0 flex items-center justify-center`}
      aria-hidden
    >
      {graphic}
    </div>
  );
};
