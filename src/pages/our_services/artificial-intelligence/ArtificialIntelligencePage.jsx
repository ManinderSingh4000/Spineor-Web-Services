import { useState } from "react";
import { Link } from "react-router-dom";
import { stats, expertiseItems, tools, successStories } from "./aiPageData";
import { ExpertiseIcon, NeuralMesh } from "./AIPageIcons";
import { TechStackIcon } from "./TechStackIcons";
import LifecycleProcess from "./LifecycleProcess";

const SectionEyebrow = ({ children }) => (
  <span className="inline-block text-xs md:text-sm font-semibold uppercase tracking-[0.18em] text-[#184a88] mb-4">
    {children}
  </span>
);

const ArtificialIntelligencePage = () => {
  const [hoveredStory, setHoveredStory] = useState(0);

  return (
    <div className="w-full bg-white text-[#0c1222] overflow-x-hidden">
      {/* ─── Hero (light) ─── */}
      <section className="relative min-h-0 sm:min-h-[85vh] lg:min-h-[88vh] flex flex-col justify-end overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#f8fafc] via-white to-[#eef6ff]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_90%_10%,rgba(56,189,248,0.12),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_0%_100%,rgba(24,74,136,0.08),transparent)]" />
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage: `linear-gradient(rgba(24,74,136,0.04) 1px, transparent 1px),
              linear-gradient(90deg, rgba(24,74,136,0.04) 1px, transparent 1px)`,
            backgroundSize: "64px 64px",
          }}
        />

        <div className="absolute right-[-5%] top-1/2 -translate-y-1/2 w-[min(50vw,480px)] opacity-50 md:opacity-80 pointer-events-none text-[#184a88] hidden sm:block">
          <NeuralMesh className="w-full h-auto" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-5 lg:px-8 w-full min-w-0 pt-24 sm:pt-28 pb-0 flex-1 flex flex-col justify-center">
          <SectionEyebrow>Artificial Intelligence</SectionEyebrow>
          <h1 className="text-[1.625rem] min-[380px]:text-3xl sm:text-4xl md:text-6xl lg:text-[4rem] font-light leading-[1.15] sm:leading-[1.1] tracking-[-0.02em] sm:tracking-[-0.03em] max-w-4xl text-[#0c1222] break-words">
            Unlock the future of business with{" "}
            <span className="font-semibold text-[#184a88]">AI-powered</span> innovation
          </h1>
          <p className="mt-4 sm:mt-6 text-base sm:text-lg md:text-xl text-slate-700 max-w-xl leading-relaxed">
            Strategy, engineering, and deployment—one partner for intelligent systems that scale
            with your ambition.
          </p>
          <div className="mt-8 sm:mt-10 flex flex-col min-[400px]:flex-row flex-wrap gap-3 sm:gap-4">
            <Link
              to="/contact"
              className="group inline-flex items-center justify-center gap-2.5 bg-[#184a88] text-white text-sm sm:text-base font-medium px-6 sm:px-8 py-3.5 sm:py-4 rounded-full hover:bg-[#133d6f] transition-all duration-300 shadow-[0_8px_30px_-8px_rgba(24,74,136,0.45)] w-full min-[400px]:w-auto"
            >
              Book a consultation
              <span className="group-hover:translate-x-0.5 transition-transform">→</span>
            </Link>
            <a
              href="#expertise"
              className="inline-flex items-center justify-center gap-2 text-sm sm:text-base text-[#184a88] border border-[#184a88]/25 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-white/80 hover:bg-[#eef6ff] transition-colors w-full min-[400px]:w-auto"
            >
              Explore capabilities
            </a>
          </div>
        </div>

        <div className="relative z-10 mt-10 sm:mt-14 md:mt-20 border-t border-slate-200/80 bg-white/70 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-5 lg:px-8 py-6 sm:py-8 md:py-10 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 md:gap-12">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`flex flex-col items-center text-center sm:items-start sm:text-left min-w-0 ${
                  i > 0
                    ? "sm:border-l sm:border-slate-200 sm:pl-6 md:pl-10 pt-6 sm:pt-0 border-t sm:border-t-0 border-slate-200/80"
                    : ""
                }`}
              >
                <p className="text-3xl md:text-4xl font-semibold tracking-tight text-[#184a88] tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-2 text-base md:text-lg text-slate-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Expertise (light cards) ─── */}
      <section id="expertise" className="relative py-24 md:py-32 px-5 lg:px-8 bg-[#f4f8fc]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 md:mb-20">
            <div className="max-w-xl">
              <SectionEyebrow>Capabilities</SectionEyebrow>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-[#0c1222]">
                Our AI <span className="font-semibold text-[#184a88]">expertise</span>
              </h2>
            </div>
            <p className="text-slate-700 text-base md:text-lg max-w-md leading-relaxed md:text-right">
              Automation, insight, and intelligent products—engineered for reliability in production
              environments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {expertiseItems.map((item, index) => (
              <article
                key={item.title}
                className={`group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-7 md:p-8 transition-all duration-500 hover:border-[#184a88]/25 hover:shadow-[0_20px_50px_-20px_rgba(24,74,136,0.15)] hover:-translate-y-0.5 ${item.span}`}
              >
                <span className="text-[10px] font-mono text-[#184a88]/60 tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="mt-5 w-12 h-12 rounded-xl bg-[#eef6ff] border border-[#184a88]/10 flex items-center justify-center text-[#184a88]">
                  <ExpertiseIcon name={item.icon} />
                </div>
                <h3 className="mt-5 text-lg sm:text-xl md:text-2xl font-semibold tracking-tight text-[#0c1222] break-words">
                  {item.title}
                </h3>
                <p className="mt-3 text-base md:text-lg text-slate-700 leading-relaxed">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Tools with icons (not buttons) ─── */}
      <section className="py-24 md:py-28 px-5 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <SectionEyebrow>Technology</SectionEyebrow>
            <h2 className="text-3xl md:text-4xl font-light tracking-tight text-[#0c1222]">
              Tools we <span className="font-semibold text-[#184a88]">master</span>
            </h2>
            <p className="mt-4 text-slate-600 text-base md:text-lg">
              Production-grade stacks across data, ML, cloud, and observability.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 max-w-5xl mx-auto">
            {tools.map((tool) => (
              <div
                key={tool.name}
                className="flex flex-col items-center text-center gap-3 sm:gap-4 p-4 sm:p-6 md:p-7 rounded-2xl bg-[#fafbfc] border border-slate-100 hover:border-slate-200 hover:bg-white hover:shadow-sm transition-all duration-300 min-w-0"
              >
                <TechStackIcon name={tool.icon} />
                <span className="text-xs sm:text-base md:text-lg font-medium text-slate-800 leading-snug break-words">
                  {tool.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Success stories (light) ─── */}
      <section className="py-24 md:py-32 px-5 lg:px-8 bg-[#f4f8fc]">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-20 items-start">
          <div className="lg:sticky lg:top-28">
            <SectionEyebrow>Case studies</SectionEyebrow>
            <h2 className="text-3xl md:text-5xl font-light tracking-tight leading-tight text-[#0c1222]">
              Success <span className="font-semibold text-[#184a88]">stories</span>
            </h2>
            <p className="mt-5 text-base md:text-lg text-slate-700 leading-relaxed max-w-sm">
              Real outcomes from teams who trusted us to design, build, and scale intelligent
              products.
            </p>
          </div>

          <div className="space-y-3">
            {successStories.map((story, index) => (
              <button
                key={story.title}
                type="button"
                onMouseEnter={() => setHoveredStory(index)}
                onFocus={() => setHoveredStory(index)}
                className={`w-full text-left rounded-2xl border p-6 md:p-8 transition-all duration-300 bg-white ${
                  hoveredStory === index
                    ? "border-[#184a88]/30 shadow-[0_12px_40px_-16px_rgba(24,74,136,0.2)]"
                    : "border-slate-200/90 hover:border-slate-300"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-sm font-mono text-[#184a88]/70">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-2 text-xl md:text-2xl font-semibold text-[#0c1222]">
                      {story.title}
                    </h3>
                    <p
                      className={`mt-3 text-sm sm:text-base md:text-lg text-slate-700 leading-relaxed transition-all duration-300 ${
                        hoveredStory === index
                          ? "opacity-100 max-h-40"
                          : "opacity-100 max-h-40 sm:opacity-0 sm:max-h-0 sm:overflow-hidden md:opacity-80 md:max-h-24"
                      }`}
                    >
                      {story.outcome}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 w-10 h-10 rounded-full border flex items-center justify-center text-sm transition-all duration-300 ${
                      hoveredStory === index
                        ? "border-[#184a88]/40 bg-[#eef6ff] text-[#184a88]"
                        : "border-slate-200 text-slate-400"
                    }`}
                  >
                    →
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Animated lifecycle process ─── */}
      <LifecycleProcess />

      {/* ─── CTA (light) ─── */}
      <section className="relative py-16 sm:py-20 md:py-24 px-4 sm:px-5 lg:px-8 overflow-hidden bg-gradient-to-r from-[#eef6ff] via-white to-[#eef6ff] border-t border-slate-100">
        <div className="relative max-w-4xl mx-auto text-center min-w-0 px-1">
          <h2 className="text-xl sm:text-2xl md:text-4xl font-light text-[#0c1222] tracking-tight leading-snug break-words">
            Let&apos;s create measurable impact{" "}
            <span className="font-semibold text-[#184a88]">for your company</span>
          </h2>
          <p className="mt-5 text-slate-700 max-w-lg mx-auto text-base md:text-lg leading-relaxed">
            Tell us about your challenge—we&apos;ll respond with a clear path from idea to
            production.
          </p>
          <Link
            to="/contact"
            className="mt-8 sm:mt-10 inline-flex items-center justify-center gap-3 bg-[#184a88] text-white text-sm sm:text-base md:text-lg font-medium px-8 sm:px-10 py-3.5 sm:py-4 rounded-full hover:bg-[#133d6f] hover:shadow-lg transition-all duration-300 w-full max-w-xs sm:max-w-none sm:w-auto mx-auto"
          >
            Get a quote
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-sm">
              →
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ArtificialIntelligencePage;
