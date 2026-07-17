import { SiAmazonwebservices, SiGooglecloud, SiKubernetes } from "react-icons/si";
import { Cloud, Activity, Server } from "lucide-react";

const REGIONS = [
  { label: "US-East", load: 72, status: "healthy" },
  { label: "EU-West", load: 58, status: "healthy" },
  { label: "AP-South", load: 41, status: "healthy" },
];

const CloudServicesHero = ({ className = "" }) => (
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
            <span className="ml-2 text-[10px] text-slate-400 font-mono">cloud-console</span>
          </div>
          <span className="flex items-center gap-1.5 text-[10px] text-emerald-400 font-medium">
            <Activity size={12} />
            All systems operational
          </span>
        </div>

        <div className="p-5 bg-gradient-to-br from-[#f8fafc] to-white border-b border-slate-100">
          <p className="text-xs font-medium text-slate-500 mb-3">Multi-cloud overview</p>
          <div className="flex gap-3">
            <div className="flex-1 rounded-xl bg-white border border-slate-100 p-3 flex flex-col items-center gap-1.5 shadow-sm">
              <SiAmazonwebservices size={22} color="#FF9900" />
              <span className="text-[10px] font-semibold text-slate-700">AWS</span>
              <span className="text-[10px] text-emerald-600">99.9%</span>
            </div>
            <div className="flex-1 rounded-xl bg-white border border-slate-100 p-3 flex flex-col items-center gap-1.5 shadow-sm">
              <SiGooglecloud size={22} color="#4285F4" />
              <span className="text-[10px] font-semibold text-slate-700">GCP</span>
              <span className="text-[10px] text-emerald-600">99.8%</span>
            </div>
            <div className="flex-1 rounded-xl bg-white border border-slate-100 p-3 flex flex-col items-center gap-1.5 shadow-sm">
              <Cloud size={22} className="text-[#0078D4]" strokeWidth={1.75} />
              <span className="text-[10px] font-semibold text-slate-700">Azure</span>
              <span className="text-[10px] text-emerald-600">99.7%</span>
            </div>
          </div>
        </div>

        <div className="p-5 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-slate-600 flex items-center gap-1.5">
              <Server size={14} className="text-[#184a88]" />
              Active regions
            </span>
            <span className="text-[#184a88] font-bold tabular-nums">3</span>
          </div>
          {REGIONS.map((r) => (
            <div key={r.label}>
              <div className="flex justify-between text-[11px] mb-1">
                <span className="text-slate-600">{r.label}</span>
                <span className="text-slate-500 tabular-nums">{r.load}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#184a88] to-cyan-400"
                  style={{ width: `${r.load}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="px-5 pb-5 flex items-center justify-between text-sm border-t border-slate-50 pt-4 mx-5">
          <span className="text-slate-500">Clusters managed</span>
          <span className="font-bold text-[#184a88] flex items-center gap-1.5">
            <SiKubernetes size={18} color="#326CE5" />
            24
          </span>
        </div>
      </div>

      <div className="absolute -left-4 md:-left-8 top-8 flex flex-col gap-2 hidden sm:flex" aria-hidden>
        <div className="w-11 h-11 rounded-xl bg-white shadow-md border flex items-center justify-center">
          <SiAmazonwebservices size={24} color="#FF9900" />
        </div>
      </div>
      <div className="absolute -right-2 md:-right-6 bottom-20 hidden sm:flex" aria-hidden>
        <div className="w-11 h-11 rounded-xl bg-white shadow-md border flex items-center justify-center">
          <SiGooglecloud size={24} color="#4285F4" />
        </div>
      </div>
    </div>
  </div>
);

export default CloudServicesHero;
