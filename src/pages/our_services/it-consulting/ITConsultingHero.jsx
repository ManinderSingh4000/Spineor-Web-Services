import { SiAmazonwebservices, SiGooglecloud } from "react-icons/si";
import { TrendingUp, CheckCircle2, BarChart3 } from "lucide-react";

const INITIATIVES = [
  { name: "Cloud migration", progress: 78, status: "On track" },
  { name: "Security audit", progress: 92, status: "Complete" },
  { name: "ERP modernization", progress: 45, status: "In progress" },
];

const ITConsultingHero = ({ className = "" }) => (
  <div className={`relative flex justify-center items-center w-full max-w-full min-w-0 overflow-hidden ${className}`}>
    <div
      className="absolute w-[300px] h-[300px] md:w-[360px] md:h-[360px] rounded-full bg-[#184a88]/10 blur-3xl"
      aria-hidden
    />

    <div className="relative z-10 w-full max-w-[min(100%,480px)] min-w-0 mx-auto">
      <div className="rounded-2xl border border-slate-200 bg-white shadow-[0_24px_56px_-20px_rgba(24,74,136,0.25)] overflow-hidden">
        <div className="bg-[#0c1222] px-5 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-400" />
            <span className="w-3 h-3 rounded-full bg-amber-400" />
            <span className="w-3 h-3 rounded-full bg-green-400" />
            <span className="ml-2 text-[10px] text-slate-400 font-mono">it-roadmap.q4</span>
          </div>
          <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-medium">
            <TrendingUp size={12} />
            +24% efficiency
          </span>
        </div>

        <div className="p-5 border-b border-slate-100 bg-[#f8fafc]">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
              <BarChart3 size={14} className="text-[#184a88]" />
              Strategic initiatives
            </span>
            <span className="text-[10px] text-slate-400">FY 2026</span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-lg bg-white border border-slate-100 py-2 px-1">
              <p className="text-lg font-bold text-[#184a88]">6</p>
              <p className="text-[9px] text-slate-500">Programs</p>
            </div>
            <div className="rounded-lg bg-white border border-slate-100 py-2 px-1">
              <p className="text-lg font-bold text-emerald-600">4</p>
              <p className="text-[9px] text-slate-500">On track</p>
            </div>
            <div className="rounded-lg bg-white border border-slate-100 py-2 px-1">
              <p className="text-lg font-bold text-slate-700">$2.1M</p>
              <p className="text-[9px] text-slate-500">Saved</p>
            </div>
          </div>
        </div>

        <div className="p-5 space-y-3">
          {INITIATIVES.map((item) => (
            <div key={item.name}>
              <div className="flex justify-between text-[11px] mb-1">
                <span className="text-slate-600 font-medium">{item.name}</span>
                <span className="text-slate-500 flex items-center gap-1">
                  {item.progress === 92 && <CheckCircle2 size={12} className="text-emerald-500" />}
                  {item.progress}%
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#184a88] to-cyan-400"
                  style={{ width: `${item.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute -left-4 md:-left-8 top-10 hidden sm:flex" aria-hidden>
        <div className="w-11 h-11 rounded-xl bg-white shadow-md border flex items-center justify-center">
          <SiAmazonwebservices size={24} color="#FF9900" />
        </div>
      </div>
      <div className="absolute -right-2 md:-right-6 bottom-24 hidden sm:flex" aria-hidden>
        <div className="w-11 h-11 rounded-xl bg-white shadow-md border flex items-center justify-center">
          <SiGooglecloud size={24} color="#4285F4" />
        </div>
      </div>
    </div>
  </div>
);

export default ITConsultingHero;
