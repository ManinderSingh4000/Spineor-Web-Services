import { SiPython, SiApachespark, SiDatabricks } from "react-icons/si";

const DataScienceHero = ({ className = "" }) => (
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
          <span className="ml-2 text-[10px] text-slate-400 font-mono">ml_pipeline.py</span>
        </div>
        <div className="p-5 bg-[#1a1f2e] font-mono text-[10px] md:text-xs leading-relaxed min-h-[140px]">
          <p><span className="text-violet-400">import</span> pandas <span className="text-violet-400">as</span> pd</p>
          <p><span className="text-violet-400">from</span> pyspark.sql <span className="text-violet-400">import</span> SparkSession</p>
          <p className="text-slate-500 mt-2"># Train &amp; deploy model</p>
          <p>model = pipeline.fit(<span className="text-emerald-400">dataset</span>)</p>
          <p>accuracy = <span className="text-amber-300">0.94</span></p>
        </div>
        <div className="p-5 border-t border-slate-100 bg-[#f8fafc]">
          <p className="text-xs font-medium text-slate-600 mb-3">Model performance</p>
          <div className="flex items-end gap-2 h-20">
            {[35, 50, 45, 70, 65, 88, 94].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t bg-gradient-to-t from-[#184a88] to-cyan-400"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          <div className="mt-4 flex justify-between text-sm">
            <span className="text-slate-500">Records processed</span>
            <span className="font-bold text-[#184a88]">2.4M</span>
          </div>
        </div>
      </div>

      <div className="absolute -left-4 md:-left-8 top-6 flex flex-col gap-2 hidden sm:flex" aria-hidden>
        <div className="w-11 h-11 rounded-xl bg-white shadow-md border flex items-center justify-center">
          <SiPython size={24} color="#3776AB" />
        </div>
        <div className="w-11 h-11 rounded-xl bg-white shadow-md border flex items-center justify-center">
          <SiApachespark size={24} color="#E25A1C" />
        </div>
      </div>
      <div className="absolute -right-2 md:-right-6 bottom-16 hidden sm:flex" aria-hidden>
        <div className="w-11 h-11 rounded-xl bg-white shadow-md border flex items-center justify-center">
          <SiDatabricks size={24} color="#FF3621" />
        </div>
      </div>
    </div>
  </div>
);

export default DataScienceHero;
