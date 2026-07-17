import React, { useState } from "react";

const reports = [
  "beyond numbers: inter-generational insights on ageism",
  "embracing all abilities report",
  "spineor nasscom ed&i whitepaper",
  "inclusion without exception report - 2021",
  "diversity & inclusion report - 2020",
];

const articles = [
  "beyond the binary",
  "baby steps - an inclusive workplace for blue collared",
  "5 best practices to make gender sensitization effective",
  "3 under-invested areas of LGBTQ+ inclusion",
  "3 innovative ways to leverage ERGs for better inclusion",
];

const EdiReports = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <div className="w-full font-sans">

      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section className="bg-blue-600 text-white py-24">
        <div className="max-w-7xl mx-auto px-8">
          <p className="text-sm mb-5 opacity-70 tracking-wide">
            home / hr news / workforce insights / ed&i
          </p>
          <h1 className="text-5xl font-semibold leading-tight mb-6 max-w-lg">
            equity, diversity & inclusion reports.
          </h1>
          <p className="max-w-lg text-blue-100 leading-8 text-base">
            Spineor is strongly committed to gender equality, inclusion and
            diversity. We believe this helps us build a more agile, productive,
            and innovative workforce that reflects the world around us.
          </p>
        </div>
      </section>


      {/* ── WHAT WE STAND FOR ───────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-8 py-10 md:py-16 grid md:grid-cols-2 gap-16 items-start">
        <h2 className="text-2xl font-semibold text-gray-800">
          what we stand for
        </h2>
        <div>
         
          <p className="text-gray-600 leading-8 text-base">
            There has been a conscious and steady effort by corporates to support
            women at the workplace in the last few years. Yet women's workforce
            participation in India continues to be one of the lowest in the world.
            We believe that embracing diversity strengthens business outcomes and
            enriches our communities.
          </p>
        </div>
      </section>


      {/* ── DIVERSITY & INCLUSION REPORTS ACCORDION ─────────────────── */}
      <section className="max-w-7xl mx-auto px-8 py-10 md:py-16 grid md:grid-cols-2 gap-16 items-start border-t border-gray-100">
        <div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-3">
            diversity & inclusion reports
          </h3>
         
        </div>

        <div className="space-y-1 pt-1">
          {reports.map((report, i) => (
            <div
              key={i}
              className="border-b border-gray-200 cursor-pointer"
              onClick={() => toggle(i)}
            >
              <div className="flex justify-between items-center py-5">
                <p className="text-gray-700 text-base pr-4">{report}</p>
                <span className="text-gray-400 text-base flex-shrink-0">
                  {openIndex === i ? "˄" : "˅"}
                </span>
              </div>
              {openIndex === i && (
                <p className="text-gray-500 text-sm leading-7 pb-5">
                  Download the full report to explore data-driven insights on
                  diversity, equity, and inclusion across industries.
                </p>
              )}
            </div>
          ))}
        </div>
      </section>


      {/* ── READ OUR LATEST EDI ARTICLES ────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-8 py-10 md:py-16 grid md:grid-cols-2 gap-16 items-start border-t border-gray-100">
        <div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-3">
            read our latest EDI specific articles.
          </h3>
         
        </div>

        <div className="space-y-1 pt-1">
          {articles.map((article, i) => (
            <div
              key={i}
              className="flex justify-between items-center border-b border-gray-200 py-5 cursor-pointer group"
            >
              <p className="text-gray-700 text-base group-hover:text-blue-600 transition-colors pr-4">
                {article}
              </p>
              <span className="text-gray-400 group-hover:text-blue-600 transition-colors flex-shrink-0">
                →
              </span>
            </div>
          ))}
        </div>
      </section>


      {/* ── WORKFORCE STRATEGIES CTA ────────────────────────────────── */}
      <section className="bg-[#0f2147] text-white mt-8">
        <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-0 items-stretch">

          <div className="py-10 md:py-16 pr-12 flex flex-col justify-center">
            <h2 className="text-3xl font-semibold mb-6 leading-snug">
              what are the best workforce strategies for employee retention?
            </h2>
            <p className="text-gray-300 leading-8 mb-10 text-base">
              Spineor helps you discover the most effective strategies to
              attract, retain, and engage top talent. Build a workforce that
              stays motivated and drives long-term success.
            </p>
            <div>
              <button className="border border-white px-7 py-3 text-sm tracking-wide hover:bg-white hover:text-[#0f2147] transition-colors">
                read more
              </button>
            </div>
          </div>

          <div className="hidden md:block">
            <img
              src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=900&auto=format&fit=crop"
              alt="workforce retention strategies"
              className="w-full h-full object-cover"
            />
          </div>

        </div>
      </section>


      {/* ── DOWNLOAD CTA ────────────────────────────────────────────── */}
      <section className="py-10 md:py-16 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <h2 className="text-3xl font-semibold text-gray-800 max-w-xl leading-snug">
            download our guide to learn{" "}
            <span className="text-blue-600">practical retention strategies.</span>
          </h2>
          <button className="border border-blue-600 text-blue-600 px-8 py-3 text-sm tracking-wide whitespace-nowrap hover:bg-blue-600 hover:text-white transition-colors">
            download now
          </button>
        </div>
      </section>

    </div>
  );
};

export default EdiReports;
