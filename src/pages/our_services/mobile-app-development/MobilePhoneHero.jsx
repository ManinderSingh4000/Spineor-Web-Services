import { SiAndroid, SiApple } from "react-icons/si";

const MobilePhoneHero = ({ className = "" }) => (
  <div className={`relative flex justify-center items-center w-full max-w-full min-w-0 overflow-hidden ${className}`}>
    <div
      className="absolute w-[280px] h-[280px] md:w-[320px] md:h-[320px] rounded-full bg-[#184a88]/10 blur-3xl"
      aria-hidden
    />
    <div className="relative z-10 w-[220px] sm:w-[260px] md:w-[300px]">
      {/* Phone frame */}
      <div className="relative rounded-[2.5rem] border-[10px] border-[#0c1222] bg-[#0c1222] shadow-[0_32px_64px_-16px_rgba(24,74,136,0.35)] overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-6 bg-[#0c1222] rounded-b-2xl z-20" aria-hidden />
        <div className="relative aspect-[9/19] w-full bg-gradient-to-b from-[#eef6ff] to-white overflow-hidden">
          {/* Status bar */}
          <div className="flex items-center justify-between px-5 pt-8 pb-2 text-[10px] font-medium text-slate-600">
            <span>9:41</span>
            <span className="flex gap-1">
              <span className="w-3 h-2 border border-slate-400 rounded-sm" />
            </span>
          </div>
          {/* App header */}
          <div className="px-4 pb-3">
            <p className="text-[10px] uppercase tracking-wider text-[#184a88] font-semibold">
              Spineor Mobile
            </p>
            <h3 className="text-sm font-semibold text-[#0c1222] mt-0.5 leading-tight">
              Your app, live &amp; growing
            </h3>
          </div>
          {/* Mock cards */}
          <div className="px-4 space-y-2.5">
            <div className="rounded-xl bg-white p-3 shadow-sm border border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#184a88] flex items-center justify-center">
                  <svg viewBox="0 0 16 16" className="w-4 h-4 text-white" fill="currentColor" aria-hidden>
                    <path d="M8 2l1.5 3h3.3l-2.7 2 1 3.5L8 9.5 5.9 10.5l1-3.5-2.7-2h3.3L8 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-[#0c1222]">Sprint delivered</p>
                  <p className="text-[9px] text-slate-500">Build v2.4 · 98% crash-free</p>
                </div>
              </div>
            </div>
            <div className="rounded-xl bg-[#184a88] p-3 text-white">
              <p className="text-[10px] opacity-80">Active users</p>
              <p className="text-xl font-bold tabular-nums">12.4k</p>
              <div className="mt-2 h-1.5 rounded-full bg-white/25 overflow-hidden">
                <div className="h-full w-[72%] rounded-full bg-cyan-300" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg bg-white/90 border border-slate-100 p-2 text-center">
                <p className="text-[9px] text-slate-500">iOS</p>
                <p className="text-xs font-bold text-[#184a88]">4.9★</p>
              </div>
              <div className="rounded-lg bg-white/90 border border-slate-100 p-2 text-center">
                <p className="text-[9px] text-slate-500">Android</p>
                <p className="text-xs font-bold text-[#3DDC84]">4.8★</p>
              </div>
            </div>
          </div>
          {/* Bottom nav */}
          <div className="absolute bottom-0 left-0 right-0 flex justify-around py-3 px-4 bg-white/95 border-t border-slate-100 backdrop-blur-sm">
            {["Home", "Apps", "Chat", "Profile"].map((label, i) => (
              <div key={label} className="flex flex-col items-center gap-0.5">
                <div
                  className={`w-5 h-5 rounded-md ${i === 0 ? "bg-[#184a88]" : "bg-slate-200"}`}
                />
                <span className={`text-[8px] ${i === 0 ? "text-[#184a88] font-semibold" : "text-slate-400"}`}>
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Floating accent phones */}
      <div
        className="absolute -left-6 md:-left-10 top-1/4 w-16 h-28 rounded-2xl border-4 border-[#0c1222]/80 bg-white shadow-lg opacity-90 -rotate-12 hidden sm:block overflow-hidden"
        aria-hidden
      >
        <div className="h-full bg-gradient-to-b from-[#eef6ff] to-[#184a88]/20 p-2">
          <div className="w-full h-2 rounded bg-[#184a88]/30 mb-2" />
          <div className="w-3/4 h-2 rounded bg-slate-200 mb-1" />
          <div className="w-full h-2 rounded bg-slate-200" />
        </div>
      </div>
      <div
        className="absolute -right-4 md:-right-8 bottom-1/4 w-14 h-24 rounded-2xl border-4 border-[#0c1222]/80 bg-white shadow-lg opacity-85 rotate-12 hidden sm:block overflow-hidden"
        aria-hidden
      >
        <div className="h-full bg-gradient-to-b from-[#3DDC84]/20 to-white p-1.5 flex flex-col items-center justify-end pb-2 gap-1">
          <SiAndroid size={22} color="#3DDC84" />
        </div>
      </div>
      <div
        className="absolute -left-2 top-8 w-10 h-10 rounded-full bg-white shadow-md border border-slate-100 flex items-center justify-center hidden md:flex"
        aria-hidden
      >
        <SiApple size={20} color="#000" />
      </div>
    </div>
  </div>
);

export default MobilePhoneHero;
