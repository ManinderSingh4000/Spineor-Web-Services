import { SiTableau, SiGoogleanalytics, SiSnowflake } from "react-icons/si";

const DataAnalyticsHero = ({ className = "" }) => (
  <div className={`relative flex justify-center items-center w-full max-w-full min-w-0 overflow-hidden ${className}`}>
    <div
      className="absolute w-[300px] h-[300px] md:w-[360px] md:h-[360px] rounded-full bg-[#184a88]/10 blur-3xl"
      aria-hidden
    />

    <div className="relative z-10 w-full max-w-[min(100%,480px)] min-w-0 mx-auto">
      <div className="rounded-2xl border border-slate-200 bg-white shadow-[0_24px_56px_-20px_rgba(24,74,136,0.25)] overflow-hidden">
        <div className="bg-[#184a88] px-5 py-4 text-white">
          <p className="text-[10px] uppercase tracking-widest opacity-80">Analytics hub</p>
          <p className="text-lg font-semibold">Executive dashboard</p>
        </div>
        <div className="p-5 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-[#eef6ff] p-4 border border-[#184a88]/10">
              <p className="text-[10px] text-slate-500 uppercase">Revenue</p>
              <p className="text-xl font-bold text-[#184a88] mt-1">$1.2M</p>
              <p className="text-xs text-emerald-600 font-medium mt-1">↑ 18%</p>
            </div>
            <div className="rounded-xl bg-[#f4f8fc] p-4 border border-slate-100">
              <p className="text-[10px] text-slate-500 uppercase">Conversion</p>
              <p className="text-xl font-bold text-slate-800 mt-1">4.7%</p>
              <p className="text-xs text-emerald-600 font-medium mt-1">↑ 0.8%</p>
            </div>
          </div>
          <div className="rounded-xl border border-slate-100 p-4">
            <p className="text-xs text-slate-600 mb-3">Traffic by channel</p>
            <div className="flex gap-3 items-center">
              <div className="w-20 h-20 rounded-full border-[10px] border-[#184a88] border-r-cyan-400 border-b-slate-200" />
              <div className="flex-1 space-y-1.5 text-xs text-slate-600">
                <div className="flex justify-between"><span>Organic</span><span className="font-semibold">42%</span></div>
                <div className="flex justify-between"><span>Paid</span><span className="font-semibold">31%</span></div>
                <div className="flex justify-between"><span>Direct</span><span className="font-semibold">27%</span></div>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 border border-slate-100">
            <span className="text-sm text-slate-600">Live users</span>
            <span className="text-lg font-bold text-[#184a88]">3,842</span>
          </div>
        </div>
      </div>

      <div className="absolute -left-4 md:-left-6 top-10 hidden sm:block" aria-hidden>
        <div className="w-11 h-11 rounded-xl bg-white shadow-md border flex items-center justify-center">
          <SiTableau size={22} color="#E97627" />
        </div>
      </div>
      <div className="absolute -right-2 md:-right-5 bottom-20 flex flex-col gap-2 hidden sm:block" aria-hidden>
        <div className="w-11 h-11 rounded-xl bg-white shadow-md border flex items-center justify-center">
          <SiGoogleanalytics size={22} color="#E37400" />
        </div>
        <div className="w-11 h-11 rounded-xl bg-white shadow-md border flex items-center justify-center">
          <SiSnowflake size={22} color="#29B5E8" />
        </div>
      </div>
    </div>
  </div>
);

export default DataAnalyticsHero;
