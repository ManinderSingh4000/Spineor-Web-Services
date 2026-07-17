import { Link, useParams, Navigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  BookOpen,
  Target,
  Layers,
} from "lucide-react";
import { getDurationProgram, durationSlugs } from "./durationProgramsData";
import { durations } from "./industrialTrainingData";

const TrainingDurationPage = () => {
  const { slug } = useParams();
  const program = getDurationProgram(slug);

  if (!program) {
    return <Navigate to="/industrial-training" replace />;
  }

  return (
    <div className="w-full bg-[#f6f8fb] text-[#0c1222] overflow-x-hidden">
      <section className="relative pt-28 sm:pt-32 pb-12 sm:pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-white via-[#f6f8fb] to-[#eef6ff]" />
        <div
          className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${program.accent}`}
          aria-hidden
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-w-0">
          <Link
            to="/industrial-training"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#184a88] hover:text-[#133d6f] mb-8"
          >
            <ArrowLeft size={16} />
            Back to program overview
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            {program.featured && (
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#184a88] bg-[#eef6ff] border border-[#184a88]/20 px-2.5 py-1 rounded-md">
                Most popular
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 text-sm text-slate-600">
              <Clock size={14} className="text-[#184a88]" />
              {program.hours}
            </span>
          </div>

          <h1 className="text-[1.75rem] min-[380px]:text-3xl sm:text-4xl lg:text-[3rem] font-semibold tracking-tight text-[#0c1222] break-words">
            <span className="text-[#184a88]">{program.label}</span> — {program.title}
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-slate-600 max-w-3xl leading-relaxed">
            {program.tagline}
          </p>
          <p className="mt-4 text-base text-slate-600 max-w-3xl leading-relaxed">{program.overview}</p>

          <p className="mt-6 inline-flex items-start gap-2 rounded-xl bg-white border border-slate-200/90 px-4 py-3 text-sm text-slate-700 max-w-3xl">
            <Target size={18} className="text-[#184a88] shrink-0 mt-0.5" />
            <span>
              <strong className="text-[#0c1222]">Ideal for:</strong> {program.idealFor}
            </span>
          </p>

          <div className="mt-10 flex flex-col min-[400px]:flex-row flex-wrap gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-[#184a88] text-white font-semibold px-8 py-4 rounded-full hover:bg-[#133d6f] transition-colors shadow-lg shadow-[#184a88]/25 w-full min-[400px]:w-auto"
            >
              Apply for {program.label}
              <ArrowRight size={18} />
            </Link>
            {durationSlugs
              .filter((s) => s !== slug)
              .map((s) => {
                const other = getDurationProgram(s);
                return (
                  <Link
                    key={s}
                    to={`/industrial-training/${s}`}
                    className="inline-flex items-center justify-center gap-2 border border-[#184a88]/25 text-[#184a88] font-medium px-6 py-3.5 rounded-full bg-white hover:bg-[#eef6ff] transition-colors w-full min-[400px]:w-auto text-sm"
                  >
                    Compare {other.label}
                  </Link>
                );
              })}
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-11 h-11 rounded-xl bg-[#184a88]/10 flex items-center justify-center text-[#184a88]">
              <BookOpen size={22} strokeWidth={1.75} />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#0c1222]">What you will be taught</h2>
              <p className="text-slate-600 text-sm sm:text-base">Structured syllabus for this duration</p>
            </div>
          </div>

          <div className="space-y-4 md:space-y-5">
            {program.modules.map((mod, index) => (
              <article
                key={mod.phase}
                className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 hover:border-[#184a88]/20 hover:shadow-md transition-all"
              >
                <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6">
                  <div className="shrink-0 flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-[#184a88] to-cyan-600 text-white font-bold text-lg">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#184a88]">
                      {mod.phase}
                    </p>
                    <h3 className="mt-1 text-xl sm:text-2xl font-semibold text-[#0c1222] break-words">
                      {mod.title}
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {mod.topics.map((topic) => (
                        <li key={topic} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700">
                          <CheckCircle2
                            size={18}
                            className="text-emerald-500 shrink-0 mt-0.5"
                            strokeWidth={2}
                          />
                          <span className="leading-relaxed">{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {program.trackOptions && (
        <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white border-y border-slate-100">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <Layers size={22} className="text-[#184a88]" />
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#0c1222]">Specialization tracks</h2>
            </div>
            <p className="text-slate-600 text-sm sm:text-base mb-6 max-w-2xl">
              Choose one primary track; mentors adapt labs and project scope to your selection.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {program.trackOptions.map((track) => (
                <li
                  key={track}
                  className="flex items-start gap-2 rounded-xl border border-slate-100 bg-[#fafbfc] px-4 py-3 text-sm sm:text-base text-slate-700"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#184a88] mt-2 shrink-0" aria-hidden />
                  {track}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Outcomes */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#0c1222] mb-6">By the end of {program.label}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {program.outcomes.map((outcome) => (
              <div
                key={outcome}
                className="flex items-start gap-3 rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6"
              >
                <CheckCircle2 size={22} className="text-[#184a88] shrink-0" />
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{outcome}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Other durations */}
      <section className="py-12 sm:pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-lg font-semibold text-slate-600 mb-4">Explore other durations</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {durations.map((d) => (
              <Link
                key={d.slug}
                to={`/industrial-training/${d.slug}`}
                className={`rounded-2xl border p-5 sm:p-6 transition-all hover:shadow-md ${
                  d.slug === slug
                    ? "border-[#184a88] bg-[#eef6ff]"
                    : "border-slate-200/90 bg-white hover:border-[#184a88]/30"
                }`}
              >
                <p className="text-2xl font-bold text-[#184a88]">{d.label}</p>
                <p className="mt-1 text-sm text-slate-600">{d.detail}</p>
                {d.slug !== slug && (
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-[#184a88]">
                    View syllabus <ArrowRight size={14} />
                  </span>
                )}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="fixed bottom-0 left-0 right-0 z-40 p-4 bg-white/90 backdrop-blur-md border-t border-slate-200 sm:hidden">
        <Link
          to="/contact"
          className="flex items-center justify-center gap-2 w-full bg-[#184a88] text-white font-semibold py-3.5 rounded-full shadow-lg"
        >
          Apply for {program.label}
          <ArrowRight size={18} />
        </Link>
      </div>
      <div className="h-20 sm:h-0" aria-hidden />
    </div>
  );
};

export default TrainingDurationPage;
