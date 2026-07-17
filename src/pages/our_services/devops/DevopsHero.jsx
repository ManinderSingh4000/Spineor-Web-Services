import { SiDocker, SiTerraform, SiGithubactions } from "react-icons/si";
import { GitBranch, CheckCircle2, Loader2 } from "lucide-react";

const PIPELINE = [
  { step: "Build", status: "done", duration: "2m 14s" },
  { step: "Test", status: "done", duration: "4m 02s" },
  { step: "Deploy", status: "running", duration: "1m 08s" },
];

const DevopsHero = ({ className = "" }) => (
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
            <span className="ml-2 text-[10px] text-slate-400 font-mono flex items-center gap-1">
              <GitBranch size={10} />
              main → production
            </span>
          </div>
          <span className="text-[10px] text-emerald-400 font-medium">Pipeline #2847</span>
        </div>

        <div className="p-5 space-y-3">
          <p className="text-xs font-medium text-slate-500">CI/CD pipeline</p>
          {PIPELINE.map((stage, i) => (
            <div key={stage.step} className="flex items-center gap-3">
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                  stage.status === "done"
                    ? "bg-emerald-50 text-emerald-600"
                    : "bg-[#184a88]/10 text-[#184a88]"
                }`}
              >
                {stage.status === "done" ? (
                  <CheckCircle2 size={18} />
                ) : (
                  <Loader2 size={18} className="animate-spin" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between text-[11px]">
                  <span className="font-medium text-slate-700">{stage.step}</span>
                  <span className="text-slate-400 tabular-nums">{stage.duration}</span>
                </div>
                {i < PIPELINE.length - 1 && (
                  <div className="h-1 mt-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        stage.status === "done" ? "bg-emerald-400 w-full" : "bg-[#184a88] w-2/3"
                      }`}
                    />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="px-5 pb-5 border-t border-slate-100 pt-4 flex items-center justify-between text-sm bg-[#f8fafc]">
          <span className="text-slate-500">Deploy frequency</span>
          <span className="font-bold text-[#184a88]">12× / week</span>
        </div>
      </div>

      <div className="absolute -left-4 md:-left-8 top-10 flex flex-col gap-2 hidden sm:flex" aria-hidden>
        <div className="w-11 h-11 rounded-xl bg-white shadow-md border flex items-center justify-center">
          <SiGithubactions size={24} color="#2088FF" />
        </div>
        <div className="w-11 h-11 rounded-xl bg-white shadow-md border flex items-center justify-center">
          <SiDocker size={24} color="#2496ED" />
        </div>
      </div>
      <div className="absolute -right-2 md:-right-6 bottom-20 hidden sm:flex" aria-hidden>
        <div className="w-11 h-11 rounded-xl bg-white shadow-md border flex items-center justify-center">
          <SiTerraform size={24} color="#844FBA" />
        </div>
      </div>
    </div>
  </div>
);

export default DevopsHero;
