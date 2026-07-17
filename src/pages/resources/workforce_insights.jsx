import React, { useState } from "react";
import { Link } from "react-router-dom";

const reports = [
  {
    label: "ed&i reports",
    path: "/resources/edi-reports",
    desc: "Explore our diversity, equity and inclusion reports that track real progress across industries.",
  },
  {
    label: "employer brand research",
    path: "/resources/employer-brand-research",
    desc: "Understand what talent really wants and how your employer brand measures up.",
  },
  {
    label: "salary trends",
    path: "/resources/salary-trends",
    desc: "Stay competitive with the latest compensation benchmarks across roles and sectors.",
  },
  {
    label: "startup hiring",
    path: "/resources/startup-hiring",
    desc: "Learn how fast-growth companies are winning the talent war in today's market.",
  },
  {
    label: "talent insights reports",
    path: "/resources/talent-insights",
    desc: "Deep-dive data on what motivates candidates and how hiring trends are shifting.",
  },
  {
    label: "talent pulse surveys",
    path: "/resources/talent-pulse",
    desc: "Quarterly snapshots of workforce sentiment, job confidence and market activity.",
  },
  {
    label: "workmonitor",
    path: "/resources/work-monitor",
    desc: "Our flagship annual research capturing the voice of the global workforce.",
  },
];

const featuredCards = [
  {
    title: "workmonitor 2026",
    tag: "global report",
    img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=600&q=80",
    path: "/resources/work-monitor",
  },
  {
    title: "salary trends india 2026",
    tag: "salary report",
    img: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=600&q=80",
    path: "/resources/salary-trends",
  },
  {
    title: "talent pulse q1 2026",
    tag: "pulse survey",
    img: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=600&q=80",
    path: "/resources/talent-pulse",
  },
  {
    title: "employer brand research 2025",
    tag: "brand research",
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
    path: "/resources/employer-brand-research",
  },
  {
    title: "ed&i in the workplace 2025",
    tag: "diversity report",
    img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=600&q=80",
    path: "/resources/edi-reports",
  },
  {
    title: "startup hiring guide",
    tag: "hiring insights",
    img: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=600&q=80",
    path: "/resources/startup-hiring",
  },
];

const WorkforceInsights = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <div className="w-full font-sans">

      {/* ── HERO ── */}
      <section className="bg-[#0f2147] text-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-5 py-10 md:py-16 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="max-w-xl">
            <p className="text-xs opacity-50 tracking-widest uppercase mb-4">
              home &rsaquo; resources &rsaquo; workforce insights
            </p>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-5">
              workforce insights
              <span className="text-blue-400 block">hub.</span>
            </h1>
            <p className="text-gray-300 text-sm leading-relaxed max-w-md">
              An invaluable source of market intelligence and thought-leadership
              reports for business leaders, hiring managers and HR professionals
              across the globe.
            </p>
            <Link
              to="/for_employer/callback"
              className="mt-8 inline-block bg-blue-500 hover:bg-blue-600 text-white text-sm px-7 py-3 transition-colors"
            >
              partner with us
            </Link>
          </div>

          {/* inbox icon */}
          <div className="flex-shrink-0 flex items-center justify-center w-36 h-36 md:w-48 md:h-48 rounded-full bg-blue-500/20 border-4 border-blue-400/40">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-20 h-20 text-blue-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* ── INTRO BAND ── */}
      <section className="bg-[#f5f0e8] py-14">
        <div className="max-w-7xl mx-auto px-4 lg:px-5 grid md:grid-cols-2 gap-12 items-start">
          <h2 className="text-lg font-semibold text-gray-800 leading-snug">
            making smarter<br />workforce decisions starts<br />with better data.
          </h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            From salary benchmarks to talent sentiment surveys and diversity
            reports, our workforce insights hub brings together all of Spineor's
            research in one place. Use our reports to benchmark your hiring
            strategy, attract top talent and stay ahead of the competition.
          </p>
        </div>
      </section>

      {/* ── REPORTS ACCORDION ── */}
      <section className="max-w-7xl mx-auto px-4 lg:px-5 py-10 md:py-16 grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-lg font-semibold text-gray-800 mb-2 leading-snug">
            explore our<br />workforce insights<br />reports.
          </h2>
          <p className="text-gray-500 text-sm leading-relaxed mt-4 max-w-xs">
            Select a report series below to access the latest edition and
            archived volumes.
          </p>
        </div>

        <div>
          {reports.map((r, i) => (
            <div
              key={i}
              className="border-b cursor-pointer"
              onClick={() => toggle(i)}
            >
              <div className="flex justify-between items-center py-4 gap-4">
                <p className="text-gray-700 text-sm font-medium capitalize">{r.label}</p>
                <span className="text-blue-500 flex-shrink-0">
                  {openIndex === i ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  )}
                </span>
              </div>

              {openIndex === i && (
                <div className="pb-5">
                  <p className="text-gray-500 text-sm mb-4 leading-relaxed">{r.desc}</p>
                  <Link
                    to={r.path}
                    className="inline-block border border-blue-600 text-blue-600 text-sm px-5 py-1.5 hover:bg-blue-600 hover:text-white transition-colors"
                  >
                    view reports
                  </Link>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ── PARTNER BANNER ── */}
      <section className="bg-[#0f2147] text-white py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-5 flex flex-col md:flex-row items-center justify-between gap-8">
          <h2 className="text-2xl md:text-3xl font-semibold leading-snug max-w-lg">
            partner with us to discover top<br />talent for your organization.
          </h2>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/for_employer/submit_vacancy"
              className="bg-blue-500 hover:bg-blue-600 text-white text-sm px-8 py-3 transition-colors text-center"
            >
              submit a vacancy
            </Link>
            <Link
              to="/for_employer/callback"
              className="border border-white text-white hover:bg-white hover:text-[#0f2147] text-sm px-8 py-3 transition-colors text-center"
            >
              request a callback
            </Link>
          </div>
        </div>
      </section>

      {/* ── FEATURED REPORTS GRID ── */}
      <section className="max-w-7xl mx-auto px-4 lg:px-5 py-10 md:py-16">
        <h2 className="text-lg font-semibold text-gray-800 mb-8">
          featured reports &amp; insights.
        </h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {featuredCards.map((card, i) => (
            <Link
              key={i}
              to={card.path}
              className="group block overflow-hidden border border-gray-100 hover:shadow-md transition-shadow"
            >
              <div className="overflow-hidden h-44">
                <img
                  src={card.img}
                  alt={card.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4">
                <span className="text-xs text-blue-500 uppercase tracking-wide font-medium">
                  {card.tag}
                </span>
                <h3 className="text-sm font-semibold text-gray-800 mt-1 capitalize leading-snug">
                  {card.title}
                </h3>
                <span className="mt-3 inline-block text-blue-600 text-xs font-medium group-hover:underline">
                  read more →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── NEWSLETTER CTA ── */}
      <section className="grid md:grid-cols-2 min-h-[420px]">
        <div className="relative overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
            alt="workforce insights newsletter"
            className="w-full h-full object-cover min-h-[320px]"
          />
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-60 h-60 rounded-full border-[12px] border-blue-500 opacity-40" />
          </div>
        </div>

        <div className="bg-gray-50 p-12 md:p-16 flex flex-col justify-center">
          <h2 className="text-3xl font-semibold mb-5 text-gray-800 leading-snug">
            workforce insights<br />delivered to your<br />inbox.
          </h2>
          <p className="text-gray-500 mb-8 leading-relaxed text-sm">
            Want to reduce your turnover rate, improve your company culture, or
            be inspired on improving employability for young people? Sign up to
            the monthly workforce insights newsletter and stay up to date with
            the latest recruitment and labour market news, tips, trends and
            reports for business leaders across the globe.
          </p>
          <div>
            <button className="border border-gray-700 text-gray-700 text-sm px-8 py-2.5 hover:bg-gray-700 hover:text-white transition-colors">
              subscribe
            </button>
          </div>
        </div>
      </section>

      {/* ── BOTTOM CTA ── */}
      <section className="bg-[#0f2147] text-white py-10 md:py-16 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <p className="text-xs opacity-50 tracking-widest uppercase mb-4">
            enterprise thought leadership
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold leading-snug mb-6">
            access trusted enterprise<br />thought leadership reports here.
          </h2>
          <p className="text-gray-400 text-sm mb-8 leading-relaxed">
            Gain access to Spineor's complete library of research reports,
            whitepapers and market intelligence trusted by HR leaders worldwide.
          </p>
          <Link
            to="/for_employer/enterprise"
            className="inline-block bg-blue-500 hover:bg-blue-600 text-white text-sm px-8 py-3 transition-colors"
          >
            explore enterprise solutions
          </Link>
        </div>
      </section>

    </div>
  );
};

export default WorkforceInsights;
