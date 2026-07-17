import { SiFigma, SiAdobephotoshop, SiAdobeillustrator } from "react-icons/si";
import { Palette, Layout } from "lucide-react";

const SWATCHES = ["#184a88", "#38bdf8", "#f59e0b", "#10b981", "#8b5cf6"];

const IdeationDesignHero = ({ className = "" }) => (
  <div className={`relative flex justify-center items-center w-full max-w-full min-w-0 overflow-hidden ${className}`}>
    <div
      className="absolute w-[300px] h-[300px] md:w-[360px] md:h-[360px] rounded-full bg-[#184a88]/10 blur-3xl"
      aria-hidden
    />

    <div className="relative z-10 w-full max-w-[min(100%,480px)] min-w-0 mx-auto">
      <div className="rounded-2xl border border-slate-200 bg-white shadow-[0_24px_56px_-20px_rgba(24,74,136,0.25)] overflow-hidden">
        <div className="bg-[#0c1222] px-5 py-3 flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-400" />
          <span className="w-3 h-3 rounded-full bg-amber-400" />
          <span className="w-3 h-3 rounded-full bg-green-400" />
          <span className="ml-2 text-[10px] text-slate-400 font-mono">design-system.fig</span>
        </div>

        <div className="p-5 bg-[#f8fafc] border-b border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
              <Palette size={14} className="text-[#184a88]" />
              Brand palette
            </span>
            <span className="text-[10px] text-slate-400">v2.4</span>
          </div>
          <div className="flex gap-2">
            {SWATCHES.map((c) => (
              <div
                key={c}
                className="flex-1 h-10 rounded-lg border border-white shadow-sm"
                style={{ backgroundColor: c }}
                aria-hidden
              />
            ))}
          </div>
        </div>

        <div className="p-5 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-dashed border-slate-200 bg-white p-4 min-h-[100px] flex flex-col gap-2">
            <Layout size={16} className="text-slate-400" />
            <div className="h-2 w-3/4 rounded bg-slate-200" />
            <div className="h-2 w-1/2 rounded bg-slate-100" />
            <div className="mt-auto h-8 rounded-lg bg-[#184a88]/10 border border-[#184a88]/20" />
          </div>
          <div className="rounded-xl border border-slate-100 bg-white p-4 shadow-sm flex flex-col gap-2">
            <p className="text-[10px] font-medium text-slate-500">Components</p>
            <div className="h-7 rounded-full bg-[#184a88] w-full" />
            <div className="h-7 rounded-full border-2 border-[#184a88] w-full" />
            <div className="flex gap-1.5 mt-1">
              <div className="h-6 flex-1 rounded bg-slate-100" />
              <div className="h-6 flex-1 rounded bg-slate-100" />
            </div>
          </div>
        </div>

        <div className="px-5 pb-5 flex items-center justify-between text-sm">
          <span className="text-slate-500">Screens designed</span>
          <span className="font-bold text-[#184a88] tabular-nums">48</span>
        </div>
      </div>

      <div className="absolute -left-4 md:-left-8 top-8 flex flex-col gap-2 hidden sm:flex" aria-hidden>
        <div className="w-11 h-11 rounded-xl bg-white shadow-md border flex items-center justify-center">
          <SiFigma size={24} color="#F24E1E" />
        </div>
        <div className="w-11 h-11 rounded-xl bg-white shadow-md border flex items-center justify-center">
          <SiAdobephotoshop size={24} color="#31A8FF" />
        </div>
      </div>
      <div className="absolute -right-2 md:-right-6 bottom-20 hidden sm:flex" aria-hidden>
        <div className="w-11 h-11 rounded-xl bg-white shadow-md border flex items-center justify-center">
          <SiAdobeillustrator size={24} color="#FF9A00" />
        </div>
      </div>
    </div>
  </div>
);

export default IdeationDesignHero;
