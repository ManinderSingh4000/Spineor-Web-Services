import { SiInstagram, SiFacebook, SiGoogleanalytics } from "react-icons/si";

const DigitalTransformHero = ({ className = "" }) => (
  <div className={`relative flex justify-center items-center w-full max-w-full min-w-0 overflow-hidden ${className}`}>
    <div
      className="absolute w-[300px] h-[300px] md:w-[360px] md:h-[360px] rounded-full bg-[#184a88]/10 blur-3xl"
      aria-hidden
    />

    <div className="relative z-10 w-full max-w-[min(100%,480px)] min-w-0 mx-auto">
      {/* Main analytics / brand dashboard card */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-[0_24px_56px_-20px_rgba(24,74,136,0.25)] overflow-hidden">
        <div className="bg-[#184a88] px-5 py-4 text-white">
          <p className="text-[10px] uppercase tracking-widest opacity-80">Brand pulse</p>
          <p className="text-lg font-semibold mt-0.5">Perception dashboard</p>
        </div>
        <div className="p-5 space-y-4">
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Reach", value: "+42%", color: "text-emerald-600" },
              { label: "Engage", value: "8.2%", color: "text-[#184a88]" },
              { label: "Leads", value: "1.2k", color: "text-slate-800" },
            ].map((m) => (
              <div key={m.label} className="rounded-xl bg-[#f4f8fc] p-3 text-center border border-slate-100">
                <p className="text-[9px] uppercase text-slate-500 tracking-wide">{m.label}</p>
                <p className={`text-base font-bold mt-1 ${m.color}`}>{m.value}</p>
              </div>
            ))}
          </div>
          <div className="rounded-xl border border-slate-100 p-4">
            <p className="text-xs font-medium text-slate-600 mb-3">Brand sentiment</p>
            <div className="flex items-end gap-1.5 h-16">
              {[40, 55, 45, 70, 65, 85, 78].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t bg-gradient-to-t from-[#184a88] to-cyan-400 opacity-90"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between rounded-xl bg-[#eef6ff] px-4 py-3 border border-[#184a88]/10">
            <div>
              <p className="text-[10px] text-slate-500">Campaign ROI</p>
              <p className="text-xl font-bold text-[#184a88]">3.4×</p>
            </div>
            <div className="flex gap-2">
              <span className="w-9 h-9 rounded-lg bg-white border border-slate-100 flex items-center justify-center shadow-sm">
                <SiGoogleanalytics size={18} color="#E37400" />
              </span>
              <span className="w-9 h-9 rounded-lg bg-white border border-slate-100 flex items-center justify-center shadow-sm">
                <SiInstagram size={18} color="#E4405F" />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating cards */}
      <div
        className="absolute -left-4 md:-left-8 top-8 rounded-xl bg-white border border-slate-200 shadow-lg p-3 hidden sm:block"
        aria-hidden
      >
        <p className="text-[9px] text-slate-500 uppercase">Social growth</p>
        <p className="text-sm font-bold text-[#184a88]">+28% MoM</p>
        <SiFacebook size={20} color="#1877F2" className="mt-2" />
      </div>
      <div
        className="absolute -right-2 md:-right-6 bottom-12 rounded-xl bg-white border border-slate-200 shadow-lg p-3 hidden sm:block"
        aria-hidden
      >
        <p className="text-[9px] text-slate-500 uppercase">Brand score</p>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-2xl font-bold text-[#184a88]">92</span>
          <span className="text-[10px] text-emerald-600 font-medium">Excellent</span>
        </div>
      </div>
    </div>
  </div>
);

export default DigitalTransformHero;
