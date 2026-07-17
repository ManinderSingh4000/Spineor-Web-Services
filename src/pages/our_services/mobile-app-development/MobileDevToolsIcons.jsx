const ICON_BOX = "w-14 h-14";
const svgClass = "w-full h-full";

export const MobileDevToolIcon = ({ name }) => {
  const icons = {
    androidStudio: (
      <svg viewBox="0 0 32 32" className={svgClass} aria-hidden>
        <path fill="#3DDC84" d="M6 12l2-4h16l2 4v12H6V12zm3 9h2v-5H9v5zm5 0h2v-5h-2v5zm5 0h2v-5h-2v5z" />
        <path fill="#4285F4" d="M4 8h24v2H4z" opacity="0.8" />
      </svg>
    ),
    vscode: (
      <svg viewBox="0 0 32 32" className={svgClass} aria-hidden>
        <path fill="#007ACC" d="M4 6l20 10-20 10 4-10-4-10zm22 0v20l-6-3.5V9.5L26 6z" />
      </svg>
    ),
    github: (
      <svg viewBox="0 0 32 32" className={svgClass} aria-hidden>
        <path
          fill="#181717"
          d="M16 4c-6.6 0-12 5.4-12 12 0 5.3 3.4 9.8 8.2 11.4.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.4-4-1.4-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.6.1-3.3 0 0 1-.3 3.3 1.2 1-.3 2-.4 3-.4s2 .1 3 .4c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 3 .1 3.3.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0028 16c0-6.6-5.4-12-12-12z"
        />
      </svg>
    ),
    bitbucket: (
      <svg viewBox="0 0 32 32" className={svgClass} aria-hidden>
        <path fill="#2684FF" d="M4 6h24l-2 20H6L4 6zm10 14l2-8h2l2 8h-6z" />
      </svg>
    ),
    jira: (
      <svg viewBox="0 0 32 32" className={svgClass} aria-hidden>
        <path fill="#2684FF" d="M16 4l12 8-6 2 6 10-6-2-6 10 6-2-6-10 6-2L16 4z" />
      </svg>
    ),
    eclipse: (
      <svg viewBox="0 0 32 32" className={svgClass} aria-hidden>
        <circle cx="16" cy="16" r="11" fill="#2C2255" fillOpacity="0.15" stroke="#2C2255" strokeWidth="1.5" />
        <path fill="#F7941E" d="M8 20c4-6 12-6 16 0-4 2-8 2-16 0z" />
        <circle cx="20" cy="14" r="3" fill="#2C2255" />
      </svg>
    ),
    sublime: (
      <svg viewBox="0 0 32 32" className={svgClass} aria-hidden>
        <rect x="6" y="6" width="20" height="20" rx="4" fill="#FF9800" fillOpacity="0.2" stroke="#FF9800" strokeWidth="1.5" />
        <path d="M10 12h12M10 16h8M10 20h10" stroke="#FF9800" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    postgres: (
      <svg viewBox="0 0 32 32" className={svgClass} aria-hidden>
        <ellipse cx="16" cy="8" rx="8" ry="3" fill="#336791" fillOpacity="0.3" stroke="#336791" strokeWidth="1.5" />
        <path d="M8 8v14c0 2.2 3.6 4 8 4s8-1.8 8-4V8" stroke="#336791" strokeWidth="1.5" fill="#336791" fillOpacity="0.15" />
        <path d="M12 14h2v4h-2zM18 14h2v4h-2z" fill="#336791" />
      </svg>
    ),
  };

  const graphic = icons[name] ?? (
    <span className="w-full h-full rounded-lg bg-[#e8f2fc] text-[#184a88] text-sm font-bold flex items-center justify-center">
      ?
    </span>
  );

  return (
    <div className={`${ICON_BOX} shrink-0 flex items-center justify-center`} aria-hidden>
      {graphic}
    </div>
  );
};
