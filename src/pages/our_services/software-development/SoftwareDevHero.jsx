import { SiReact, SiJavascript, SiHtml5, SiCss3 } from "react-icons/si";

const CODE_LINES = [
  { indent: 0, parts: [{ t: "import", c: "text-violet-600" }, { t: " { App } ", c: "text-slate-600" }, { t: "from", c: "text-violet-600" }, { t: " 'react'", c: "text-emerald-600" }] },
  { indent: 0, parts: [{ t: "export default function", c: "text-violet-600" }, { t: " SpineorApp()", c: "text-[#184a88]" }] },
  { indent: 0, parts: [{ t: "  return (", c: "text-slate-500" }] },
  { indent: 1, parts: [{ t: "<main", c: "text-rose-500" }, { t: " className=", c: "text-slate-600" }, { t: '"app-shell"', c: "text-emerald-600" }, { t: ">", c: "text-rose-500" }] },
  { indent: 2, parts: [{ t: "<h1>", c: "text-rose-500" }, { t: "Build. Ship. Scale.", c: "text-slate-700" }, { t: "</h1>", c: "text-rose-500" }] },
  { indent: 2, parts: [{ t: "<Dashboard ", c: "text-sky-600" }, { t: "live", c: "text-amber-600" }, { t: " />", c: "text-sky-600" }] },
  { indent: 1, parts: [{ t: "</main>", c: "text-rose-500" }] },
  { indent: 0, parts: [{ t: "  )", c: "text-slate-500" }] },
];

const SoftwareDevHero = ({ className = "" }) => (
  <div className={`relative flex justify-center items-center w-full max-w-full min-w-0 overflow-hidden ${className}`}>
    <div
      className="absolute w-[300px] h-[300px] md:w-[360px] md:h-[360px] rounded-full bg-[#184a88]/10 blur-3xl"
      aria-hidden
    />

    {/* Laptop */}
    <div className="relative z-10 w-full max-w-[min(100%,520px)] min-w-0 mx-auto">
      <div className="rounded-t-xl border border-slate-200 bg-slate-100 px-3 pt-3 pb-0 shadow-lg">
        <div className="flex gap-1.5 mb-2 px-1">
          <span className="w-3 h-3 rounded-full bg-red-400" />
          <span className="w-3 h-3 rounded-full bg-amber-400" />
          <span className="w-3 h-3 rounded-full bg-green-400" />
          <span className="ml-3 text-[10px] text-slate-500 font-mono">spineor-app.tsx</span>
        </div>
        <div className="rounded-t-lg bg-[#1e1e2e] p-4 md:p-5 min-h-[220px] md:min-h-[260px] font-mono text-[11px] md:text-xs leading-relaxed overflow-hidden">
          {CODE_LINES.map((line, i) => (
            <div key={i} className="flex whitespace-pre" style={{ paddingLeft: `${line.indent * 16}px` }}>
              <span className="text-slate-600 select-none w-5 shrink-0">{i + 1}</span>
              <span>
                {line.parts.map((p, j) => (
                  <span key={j} className={p.c}>
                    {p.t}
                  </span>
                ))}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="h-3 bg-gradient-to-b from-slate-200 to-slate-300 rounded-b-sm mx-8" aria-hidden />
      <div className="h-2 bg-slate-300 rounded-b-xl mx-4 shadow-md" aria-hidden />

      {/* Floating tech badges */}
      <div className="absolute -left-2 md:-left-6 top-1/4 flex flex-col gap-2 hidden sm:flex" aria-hidden>
        <div className="w-11 h-11 rounded-xl bg-white shadow-md border border-slate-100 flex items-center justify-center">
          <SiReact size={24} color="#61DAFB" />
        </div>
        <div className="w-11 h-11 rounded-xl bg-white shadow-md border border-slate-100 flex items-center justify-center">
          <SiJavascript size={24} color="#F7DF1E" />
        </div>
      </div>
      <div className="absolute -right-2 md:-right-4 bottom-1/3 flex flex-col gap-2 hidden sm:flex" aria-hidden>
        <div className="w-11 h-11 rounded-xl bg-white shadow-md border border-slate-100 flex items-center justify-center">
          <SiHtml5 size={24} color="#E34F26" />
        </div>
        <div className="w-11 h-11 rounded-xl bg-white shadow-md border border-slate-100 flex items-center justify-center">
          <SiCss3 size={24} color="#1572B6" />
        </div>
      </div>
    </div>
  </div>
);

export default SoftwareDevHero;
