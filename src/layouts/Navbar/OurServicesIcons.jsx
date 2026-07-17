const iconClass = "w-10 h-10 shrink-0";

const icons = {
  ai: (
    <svg viewBox="0 0 48 48" fill="none" className={iconClass} aria-hidden>
      <path
        d="M18 14c0-4 3-7 7-7s7 3 7 7c0 2-1 4-2 5l-2 14h-6L20 19c-1-1-2-3-2-5z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <rect x="20" y="22" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M22 26h4M24 24v4" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="24" cy="10" r="2" fill="currentColor" />
    </svg>
  ),
  software: (
    <svg viewBox="0 0 48 48" fill="none" className={iconClass} aria-hidden>
      <rect x="8" y="10" width="32" height="22" rx="2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8 32h32" stroke="currentColor" strokeWidth="1.8" />
      <path d="M20 36h8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="30" cy="18" r="5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M30 16v4M28 18h4" stroke="currentColor" strokeWidth="1.2" />
      <path d="M14 18l3-2 3 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  cloud: (
    <svg viewBox="0 0 48 48" fill="none" className={iconClass} aria-hidden>
      <path
        d="M14 30h22a8 8 0 000-16 10 10 0 00-19-3 8 8 0 00-3 19z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="22" r="4" stroke="currentColor" strokeWidth="1.5" />
      <path d="M22 22h4M24 20v4" stroke="currentColor" strokeWidth="1.2" />
      <path d="M30 28l3 3M18 28l-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  consulting: (
    <svg viewBox="0 0 48 48" fill="none" className={iconClass} aria-hidden>
      <circle cx="24" cy="14" r="5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M14 36c0-6 4.5-10 10-10s10 4 10 10" stroke="currentColor" strokeWidth="1.8" />
      <path d="M10 18c2-2 4-3 6-3M38 18c-2-2-4-3-6-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="10" cy="20" r="2" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="38" cy="20" r="2" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="24" cy="30" r="3" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
  cloudManaged: (
    <svg viewBox="0 0 48 48" fill="none" className={iconClass} aria-hidden>
      <path
        d="M14 22h20a7 7 0 000-14 9 9 0 00-17-2 7 7 0 00-3 16z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle cx="24" cy="18" r="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M18 34h12M21 30v8M27 30v8M15 38h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  staffAugmentation: (
    <svg viewBox="0 0 48 48" fill="none" className={iconClass} aria-hidden>
      <path d="M24 8v8M20 12h8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M18 16h12l-2 6H20l-2-6z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="16" cy="34" r="4" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="32" cy="34" r="4" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="24" cy="38" r="4" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
  digitalTransformation: (
    <svg viewBox="0 0 48 48" fill="none" className={iconClass} aria-hidden>
      <circle cx="24" cy="24" r="10" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="24" cy="24" r="4" stroke="currentColor" strokeWidth="1.5" />
      <path d="M24 8v4M24 36v4M8 24h4M36 24h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M12 12l3 3M33 33l3 3M33 12l-3 3M12 33l-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  blockchain: (
    <svg viewBox="0 0 48 48" fill="none" className={iconClass} aria-hidden>
      <ellipse cx="16" cy="24" rx="8" ry="5" stroke="currentColor" strokeWidth="1.8" />
      <ellipse cx="32" cy="24" rx="8" ry="5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M24 19v10" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  ),
  devops: (
    <svg viewBox="0 0 48 48" fill="none" className={iconClass} aria-hidden>
      <circle cx="18" cy="22" r="8" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="30" cy="26" r="8" stroke="currentColor" strokeWidth="1.8" />
      <path d="M32 14a12 12 0 010 20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  mobile: (
    <svg viewBox="0 0 48 48" fill="none" className={iconClass} aria-hidden>
      <rect x="16" y="6" width="16" height="36" rx="3" stroke="currentColor" strokeWidth="1.8" />
      <path d="M20 14h8M20 18h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="28" cy="26" r="4" stroke="currentColor" strokeWidth="1.5" />
      <path d="M28 24v4M26 26h4" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="24" cy="36" r="1.5" fill="currentColor" />
    </svg>
  ),
  dataScience: (
    <svg viewBox="0 0 48 48" fill="none" className={iconClass} aria-hidden>
      <rect x="8" y="12" width="24" height="18" rx="2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M14 26l4-6 4 4 6-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="36" cy="30" r="6" stroke="currentColor" strokeWidth="1.8" />
      <path d="M34 30h4M36 28v4" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  ),
  ideation: (
    <svg viewBox="0 0 48 48" fill="none" className={iconClass} aria-hidden>
      <path
        d="M24 8c-6 0-10 4-10 10 0 4 2 7 5 9v5h10v-5c3-2 5-5 5-9 0-6-4-10-10-10z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M18 38h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M32 14l4-2M34 22l4 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  iot: (
    <svg viewBox="0 0 48 48" fill="none" className={iconClass} aria-hidden>
      <path
        d="M14 18h20a6 6 0 100-12 8 8 0 00-15-1 6 6 0 00-5 13z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <rect x="18" y="30" width="12" height="14" rx="2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M20 18v6M24 18v8M28 18v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
};

const OurServiceIcon = ({ name }) => icons[name] ?? null;

export default OurServiceIcon;
