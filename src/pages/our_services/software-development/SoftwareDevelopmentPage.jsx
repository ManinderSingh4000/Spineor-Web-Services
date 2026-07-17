import { Link } from "react-router-dom";
import { stats, services, tools, wayWeWork } from "./softwareDevPageData";
import { ServiceBrandIcon, ToolBrandIcon, WayWeWorkBrandIcon } from "./BrandIconBox";
import SoftwareDevHero from "./SoftwareDevHero";
import LifecycleProcess from "../artificial-intelligence/LifecycleProcess";

const SectionEyebrow = ({ children }) => (
  <span className="inline-block text-xs md:text-sm font-semibold uppercase tracking-[0.18em] text-[#184a88] mb-4">
    {children}
  </span>
);

const SoftwareDevelopmentPage = () => {
  return (
    <div className="w-full bg-white text-[#0c1222] overflow-x-hidden">
      {/* Hero */}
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

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-5 lg:px-8 w-full min-w-0 pt-24 sm:pt-28 pb-0 flex-1">
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-8 items-center min-h-0 lg:min-h-[min(70vh,640px)]">
            <div className="flex flex-col justify-center min-w-0 order-2 lg:order-1">
              <SectionEyebrow>Software Development</SectionEyebrow>
              <h1 className="text-[1.625rem] min-[380px]:text-3xl sm:text-4xl md:text-5xl lg:text-[3.75rem] font-light leading-[1.15] sm:leading-[1.1] tracking-[-0.02em] sm:tracking-[-0.03em] max-w-xl text-[#0c1222] break-words">
                Deciphering the power of{" "}
                <span className="font-semibold text-[#184a88]">coding</span>
              </h1>
              <p className="mt-4 sm:mt-6 text-base sm:text-lg md:text-xl text-slate-700 max-w-xl leading-relaxed">
                Integrated technology services that help organizations digitize, scale, and
                achieve goals with software built to last.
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
                  href="#services"
                  className="inline-flex items-center justify-center gap-2 text-sm sm:text-base text-[#184a88] border border-[#184a88]/25 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-white/80 hover:bg-[#eef6ff] transition-colors w-full min-[400px]:w-auto"
                >
                  What we serve
                </a>
              </div>
            </div>

            <div className="flex justify-center lg:justify-end pb-4 sm:pb-8 lg:pb-0 w-full min-w-0 overflow-hidden order-1 lg:order-2">
              <SoftwareDevHero className="w-full max-w-[min(100%,520px)] lg:max-w-none min-w-0" />
            </div>
          </div>
        </div>

        <div className="relative z-10 mt-6 sm:mt-8 lg:mt-4 border-t border-slate-200/80 bg-white/70 backdrop-blur-sm">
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

      {/* What do we serve — 12 services */}
      <section id="services" className="relative py-24 md:py-32 px-5 lg:px-8 bg-[#f4f8fc]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 md:mb-20">
            <div className="max-w-xl">
              <SectionEyebrow>Capabilities</SectionEyebrow>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-[#0c1222]">
                What do we <span className="font-semibold text-[#184a88]">serve?</span>
              </h2>
            </div>
            <p className="text-slate-700 text-base md:text-lg max-w-lg leading-relaxed md:text-right">
              Integrated technological services that help corporate organizations digitize and
              achieve their goals.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5">
            {services.map((item, index) => (
              <article
                key={item.name}
                className="group rounded-2xl border border-slate-200/90 bg-white p-6 md:p-7 transition-all duration-500 hover:border-[#184a88]/25 hover:shadow-[0_20px_50px_-20px_rgba(24,74,136,0.15)] hover:-translate-y-0.5"
              >
                <span className="text-sm font-mono text-[#184a88]/60 tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="mt-4 flex items-center justify-center w-16 h-16 rounded-xl bg-[#fafbfc] border border-slate-100">
                  <ServiceBrandIcon name={item.icon} />
                </div>
                <h3 className="mt-4 text-base sm:text-lg md:text-xl font-semibold tracking-tight text-[#0c1222] break-words">
                  {item.name}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-slate-700 leading-relaxed">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Tools */}
      <section className="py-24 md:py-28 px-5 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <SectionEyebrow>Technology</SectionEyebrow>
            <h2 className="text-3xl md:text-4xl font-light tracking-tight text-[#0c1222]">
              Tools we <span className="font-semibold text-[#184a88]">use</span>
            </h2>
            <p className="mt-4 text-slate-600 text-base md:text-lg">
              In every step, doing everything possible—with the IDEs and platforms teams trust.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto">
            {tools.map((tool) => (
              <div
                key={tool.name}
                className="flex flex-col items-center text-center gap-4 p-6 md:p-7 rounded-2xl bg-[#fafbfc] border border-slate-100 hover:border-slate-200 hover:bg-white hover:shadow-sm transition-all duration-300"
              >
                <ToolBrandIcon name={tool.icon} />
                <span className="text-base md:text-lg font-medium text-slate-800 leading-snug">
                  {tool.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The way we work */}
      <section className="py-24 md:py-32 px-5 lg:px-8 bg-[#f4f8fc]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14 md:mb-20">
            <SectionEyebrow>Our approach</SectionEyebrow>
            <h2 className="text-3xl md:text-5xl font-light tracking-tight text-[#0c1222]">
              The way we <span className="font-semibold text-[#184a88]">work</span>
            </h2>
            <p className="mt-4 text-base md:text-lg text-slate-700 leading-relaxed">
              Exploring every possibility at every stage—from discovery through long-term support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {wayWeWork.map((item, index) => (
              <article
                key={item.title}
                className="rounded-2xl border border-slate-200/90 bg-white p-7 md:p-8 hover:border-[#184a88]/20 hover:shadow-md transition-all duration-300"
              >
                <span className="text-sm font-mono text-[#184a88]/60">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="mt-5">
                  <WayWeWorkBrandIcon name={item.icon} />
                </div>
                <h3 className="mt-5 text-xl md:text-2xl font-semibold text-[#0c1222]">{item.title}</h3>
                <p className="mt-3 text-base md:text-lg text-slate-700 leading-relaxed">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <LifecycleProcess />

      {/* CTA */}
      <section className="relative py-16 sm:py-20 md:py-24 px-4 sm:px-5 lg:px-8 overflow-hidden bg-gradient-to-r from-[#eef6ff] via-white to-[#eef6ff] border-t border-slate-100">
        <div className="relative max-w-4xl mx-auto text-center min-w-0 px-1">
          <h2 className="text-xl sm:text-2xl md:text-4xl font-light text-[#0c1222] tracking-tight leading-snug break-words">
            Let&apos;s create measurable impact{" "}
            <span className="font-semibold text-[#184a88]">for your company</span>
          </h2>
          <p className="mt-5 text-slate-700 max-w-lg mx-auto text-base md:text-lg leading-relaxed">
            Tell us about your project—we&apos;ll craft a development plan that fits your timeline
            and budget.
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

export default SoftwareDevelopmentPage;
