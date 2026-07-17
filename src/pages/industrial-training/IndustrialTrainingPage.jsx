import { Link } from "react-router-dom";
import {
  Rocket,
  Wrench,
  Award,
  Users,
  Briefcase,
  CalendarDays,
  ArrowRight,
  GraduationCap,
  Sparkles,
} from "lucide-react";
import { highlights, technologies, durations, eligibility } from "./industrialTrainingData";
import TrainingIllustration from "./TrainingIllustration";
import { TechBrandIcon } from "./TechBrandIcon";

const iconMap = {
  project: Rocket,
  handsOn: Wrench,
  cert: Award,
  mentor: Users,
  career: Briefcase,
  flexible: CalendarDays,
};

const IndustrialTrainingPage = () => (
  <div className="w-full bg-[#f6f8fb] text-[#0c1222] overflow-x-hidden">
    {/* Hero */}
    <section className="relative pt-28 sm:pt-32 pb-16 sm:pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-white via-[#f6f8fb] to-[#eef6ff]" />
      <div className="absolute top-20 right-0 w-[min(90vw,520px)] h-[min(90vw,520px)] rounded-full bg-[#184a88]/8 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-cyan-400/10 blur-3xl pointer-events-none" />
      <div
        className="absolute inset-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(24,74,136,0.07) 1px, transparent 0)`,
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-14 items-center">
          <div className="min-w-0 order-2 lg:order-1">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#184a88]/10 border border-[#184a88]/15 px-4 py-1.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#184a88] mb-6">
              <GraduationCap size={16} strokeWidth={2} />
              For students & graduates
            </span>
            <h1 className="text-[1.75rem] min-[380px]:text-3xl sm:text-4xl lg:text-[3.25rem] font-semibold tracking-tight text-[#0c1222] leading-[1.12]">
              Industrial Training{" "}
              <span className="text-[#184a88]">Program</span>
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              Gain hands-on experience through our comprehensive Industrial Training Program
              designed for students, fresh graduates, and aspiring professionals.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-slate-200/80 px-3 py-2 text-sm text-slate-700 shadow-sm">
                <Sparkles size={14} className="text-amber-500" />
                Live projects
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-slate-200/80 px-3 py-2 text-sm text-slate-700 shadow-sm">
                Mentor-led
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-slate-200/80 px-3 py-2 text-sm text-slate-700 shadow-sm">
                Placement support
              </span>
            </div>

          </div>

          <div className="relative flex justify-center lg:justify-end min-w-0 order-1 lg:order-2">
            <div className="relative w-full max-w-[min(100%,400px)]">
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-[#184a88]/15 to-cyan-400/10 blur-2xl" aria-hidden />
              <TrainingIllustration className="relative w-full h-auto drop-shadow-xl" />
              <Link
                id="apply"
                to="/contact"
                className="hidden sm:inline-flex absolute -bottom-2 left-1/2 -translate-x-1/2 lg:left-auto lg:translate-x-0 lg:right-4 lg:bottom-6 items-center gap-2.5 bg-[#184a88] text-white font-semibold px-8 py-4 rounded-full hover:bg-[#133d6f] hover:scale-[1.02] transition-all shadow-[0_16px_40px_-12px_rgba(24,74,136,0.55)] whitespace-nowrap"
              >
                Apply job now
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Highlights — bento */}
    <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#0c1222]">Program highlights</h2>
            <p className="mt-2 text-slate-600 text-sm sm:text-base max-w-lg">
              Everything you need to move from classroom concepts to industry-ready skills.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {highlights.map((item, i) => {
            const Icon = iconMap[item.icon];
            return (
              <article
                key={item.title}
                className={`group relative rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-7 transition-all duration-300 hover:border-[#184a88]/25 hover:shadow-[0_20px_50px_-24px_rgba(24,74,136,0.2)] hover:-translate-y-0.5 ${
                  i === 0 ? "sm:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <span className="text-[10px] font-mono text-[#184a88]/50 tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="mt-4 w-12 h-12 rounded-xl bg-gradient-to-br from-[#eef6ff] to-white border border-[#184a88]/10 flex items-center justify-center text-[#184a88] group-hover:scale-105 transition-transform">
                  <Icon size={22} strokeWidth={1.75} />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[#0c1222] break-words">{item.title}</h3>
                <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>

    {/* Technologies */}
    <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-semibold text-[#0c1222]">Technologies covered</h2>
        <p className="mt-2 text-slate-600 text-sm sm:text-base mb-8">
          Stacks and domains you can specialize in during your training track.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-3 sm:gap-4">
          {technologies.map((tech) => (
            <div
              key={tech.name}
              className="flex flex-col items-center text-center gap-3 p-4 sm:p-5 rounded-2xl border border-slate-200/90 bg-[#fafbfc] hover:border-[#184a88]/25 hover:bg-white hover:shadow-sm transition-all min-w-0"
            >
              <TechBrandIcon name={tech.icon} />
              <span className="text-xs sm:text-sm font-medium text-slate-800 leading-snug break-words">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Duration */}
    <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-semibold text-[#0c1222]">Training duration</h2>
        <p className="mt-2 text-slate-600 text-sm sm:text-base mb-8">
          Pick a timeline that matches your academic calendar or career goals.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {durations.map((d) => (
            <Link
              key={d.slug}
              to={`/industrial-training/${d.slug}`}
              className={`group relative rounded-2xl border bg-white p-6 sm:p-8 overflow-hidden transition-all hover:shadow-lg hover:-translate-y-0.5 ${
                d.featured
                  ? "border-[#184a88]/40 shadow-[0_20px_50px_-20px_rgba(24,74,136,0.25)] md:-translate-y-1"
                  : "border-slate-200/90"
              }`}
            >
              <div
                className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${d.accent}`}
                aria-hidden
              />
              {d.featured && (
                <span className="absolute top-4 right-4 text-[10px] font-bold uppercase tracking-wider text-[#184a88] bg-[#eef6ff] px-2 py-1 rounded-md">
                  Popular
                </span>
              )}
              <p className="text-3xl sm:text-4xl font-bold text-[#184a88] tabular-nums">{d.label}</p>
              <p className="mt-1 text-lg font-semibold text-[#0c1222]">{d.title}</p>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">{d.detail}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#184a88] group-hover:gap-2.5 transition-all">
                View full syllabus
                <ArrowRight size={16} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>

    {/* Eligibility + CTA */}
    <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="rounded-3xl border border-[#184a88]/15 bg-gradient-to-br from-[#184a88] to-[#1e5a9e] p-8 sm:p-12 text-white overflow-hidden relative">
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
              backgroundSize: "24px 24px",
            }}
            aria-hidden
          />
          <div className="relative z-10 grid lg:grid-cols-[1fr_auto] gap-8 items-center">
            <div className="min-w-0">
              <h2 className="text-xl sm:text-2xl font-semibold">Eligibility</h2>
              <p className="mt-4 text-sm sm:text-base text-white/90 leading-relaxed break-words">
                {eligibility}
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white text-[#184a88] font-semibold px-8 py-4 rounded-full hover:bg-[#eef6ff] transition-colors shrink-0 w-full lg:w-auto shadow-lg"
            >
              Apply job now
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>

    {/* Mobile sticky CTA */}
    <div className="fixed bottom-0 left-0 right-0 z-40 p-4 bg-white/90 backdrop-blur-md border-t border-slate-200 sm:hidden">
      <Link
        to="/contact"
        className="flex items-center justify-center gap-2 w-full bg-[#184a88] text-white font-semibold py-3.5 rounded-full shadow-lg"
      >
        Apply job now
        <ArrowRight size={18} />
      </Link>
    </div>
    <div className="h-20 sm:h-0" aria-hidden />
  </div>
);

export default IndustrialTrainingPage;
