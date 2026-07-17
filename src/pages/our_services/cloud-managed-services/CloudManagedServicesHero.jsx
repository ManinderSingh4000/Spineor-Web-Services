import { SiAmazonwebservices, SiGooglecloud, SiKubernetes } from "react-icons/si";
import { Cloud, Shield, Activity } from "lucide-react";

const REGIONS = [
  { name: "Primary", status: "Healthy", uptime: "99.97%" },
  { name: "DR Site", status: "Synced", uptime: "99.95%" },
];

const CloudManagedServicesHero = ({ className = "" }) => (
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
            <span className="ml-2 text-[10px] text-slate-400 font-mono">managed-ops</span>
          </div>
          <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-medium">
            <Activity size={12} />
            SLA met
          </span>
        </div>

        <div className="p-5 bg-gradient-to-br from-[#f8fafc] to-white border-b border-slate-100">
          <p className="text-xs font-medium text-slate-500 mb-3">Managed environments</p>
          <div className="flex gap-2">
            <div className="flex-1 rounded-xl bg-white border border-slate-100 p-3 flex flex-col items-center gap-1 shadow-sm">
              <SiAmazonwebservices size={20} color="#FF9900" />
              <span className="text-[10px] font-semibold text-slate-700">AWS</span>
            </div>
            <div className="flex-1 rounded-xl bg-white border border-slate-100 p-3 flex flex-col items-center gap-1 shadow-sm">
              <SiGooglecloud size={20} color="#4285F4" />
              <span className="text-[10px] font-semibold text-slate-700">GCP</span>
            </div>
            <div className="flex-1 rounded-xl bg-white border border-slate-100 p-3 flex flex-col items-center gap-1 shadow-sm">
              <Cloud size={20} className="text-[#0078D4]" strokeWidth={1.75} />
              <span className="text-[10px] font-semibold text-slate-700">Azure</span>
            </div>
          </div>
        </div>

        <div className="p-5 space-y-3">
          {REGIONS.map((r) => (
            <div
              key={r.name}
              className="flex items-center justify-between rounded-xl border border-slate-100 bg-[#f8fafc] px-3 py-2.5"
            >
              <div className="flex items-center gap-2">
                <Shield size={14} className="text-[#184a88]" />
                <span className="text-[11px] font-medium text-slate-700">{r.name}</span>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-emerald-600 font-medium">{r.status}</p>
                <p className="text-[10px] text-slate-500 tabular-nums">{r.uptime}</p>
              </div>
            </div>
          ))}
          <div className="flex items-center justify-between text-sm pt-1">
            <span className="text-slate-500 flex items-center gap-1.5">
              <SiKubernetes size={16} color="#326CE5" />
              Clusters managed
            </span>
            <span className="font-bold text-[#184a88]">18</span>
          </div>
        </div>
      </div>

      <div className="absolute -left-4 md:-left-8 top-12 hidden sm:flex" aria-hidden>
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

export default CloudManagedServicesHero;
