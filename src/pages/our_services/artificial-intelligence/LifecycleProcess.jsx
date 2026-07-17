import { useEffect, useState } from "react";
import { processSteps } from "./aiPageData";

const ProcessStepIcon = ({ id, active }) => (
  <div
    className={`w-12 h-12 md:w-14 md:h-14 rounded-2xl flex items-center justify-center transition-all duration-500 ${
      active
        ? "bg-[#184a88] text-white shadow-lg shadow-[#184a88]/25 scale-110"
        : "bg-white border border-slate-200 text-[#184a88]"
    }`}
  >
    <span className="text-lg md:text-xl font-semibold tabular-nums">
      {processSteps.findIndex((s) => s.id === id) + 1}
    </span>
  </div>
);

const LifecycleProcess = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const activeStep = processSteps[activeIndex];

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((i) => (i + 1) % processSteps.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <section className="py-16 sm:py-24 md:py-28 px-4 sm:px-5 lg:px-8 bg-gradient-to-b from-[#f0f7ff] to-white overflow-x-hidden">
      <style>{`
        @keyframes lifecycle-flow {
          0% { background-position: 0% 50%; }
          100% { background-position: 200% 50%; }
        }
        @keyframes lifecycle-pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.15); opacity: 0.85; }
        }
        @keyframes lifecycle-fade-in {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .lifecycle-track {
          background: linear-gradient(90deg, #184a88 0%, #38bdf8 50%, #184a88 100%);
          background-size: 200% 100%;
          animation: lifecycle-flow 3s linear infinite;
        }
        .lifecycle-dot-active {
          animation: lifecycle-pulse 2s ease-in-out infinite;
        }
        .lifecycle-content {
          animation: lifecycle-fade-in 0.5s ease-out;
        }
      `}</style>

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-block text-xs md:text-sm font-semibold uppercase tracking-[0.18em] text-[#184a88] mb-4">
            Lifecycle
          </span>
          <h2 className="text-3xl md:text-4xl font-light tracking-tight text-[#0c1222]">
            Our development <span className="font-semibold text-[#184a88]">process</span>
          </h2>
          <p className="mt-4 text-slate-600 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            From first conversation to production—watch how each phase connects in your AI journey.
          </p>
        </div>

        {/* Animated horizontal lifecycle */}
        <div
          className="hidden lg:block mb-12"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative max-w-5xl mx-auto px-2 sm:px-4">
            <div className="absolute top-7 left-[10%] right-[10%] h-1 rounded-full bg-slate-200 overflow-hidden">
              <div
                className="h-full rounded-full lifecycle-track transition-all duration-700 ease-out"
                style={{
                  width: `${((activeIndex + 1) / processSteps.length) * 100}%`,
                  animationPlayState: paused ? "paused" : "running",
                }}
              />
            </div>
            <div className="relative flex justify-between">
              {processSteps.map((step, index) => (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className="flex flex-col items-center gap-3 group"
                >
                  <div className={activeIndex === index ? "lifecycle-dot-active" : ""}>
                    <ProcessStepIcon id={step.id} active={activeIndex === index} />
                  </div>
                  <span
                    className={`text-xs lg:text-sm font-medium text-center max-w-[4.5rem] lg:max-w-[7rem] leading-tight transition-colors ${
                      activeIndex === index ? "text-[#184a88]" : "text-slate-600"
                    }`}
                  >
                    {step.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile: vertical lifecycle */}
        <div
          className="lg:hidden space-y-0 mb-8"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {processSteps.map((step, index) => (
            <button
              key={step.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              className="flex w-full gap-4 items-stretch text-left"
            >
              <div className="flex flex-col items-center">
                <ProcessStepIcon id={step.id} active={activeIndex === index} />
                {index < processSteps.length - 1 && (
                  <div
                    className={`w-0.5 flex-1 min-h-[24px] my-1 transition-colors duration-500 ${
                      index < activeIndex ? "bg-[#184a88]" : "bg-slate-200"
                    }`}
                  />
                )}
              </div>
              <div className="pb-6 pt-2">
                <p
                  className={`text-base font-medium ${
                    activeIndex === index ? "text-[#184a88]" : "text-slate-700"
                  }`}
                >
                  {step.label}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Active step detail */}
        <div
          key={activeStep.id}
          className="lifecycle-content max-w-3xl mx-auto rounded-2xl sm:rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-8 md:p-10 shadow-[0_20px_60px_-24px_rgba(24,74,136,0.15)] min-w-0"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-[#184a88]">
            {activeStep.tagline}
          </p>
          <h3 className="mt-2 text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight text-[#0c1222] break-words">
            {activeStep.label}
          </h3>
          <p className="mt-4 text-base md:text-lg text-slate-700 leading-relaxed">{activeStep.copy}</p>
          <div className="mt-6 flex items-center gap-2">
            {processSteps.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to step ${i + 1}`}
                onClick={() => setActiveIndex(i)}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  i === activeIndex ? "w-8 bg-[#184a88]" : "w-2 bg-slate-200 hover:bg-slate-300"
                }`}
              />
            ))}
            {!paused && (
              <span className="ml-2 sm:ml-3 text-[10px] sm:text-xs text-slate-500 uppercase tracking-wider hidden sm:inline">
                Auto-advancing
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LifecycleProcess;
