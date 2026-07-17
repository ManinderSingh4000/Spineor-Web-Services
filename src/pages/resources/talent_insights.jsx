import React, { useState } from "react";

const reports = [
  "spineor india talent insights report 2025 - ed 1",
  "talent insights report 2024 - ed 2",
  "talent insights report 2024 - ed 1",
  "spineor india talent insights report 2023, first edition",
  "spineor india talent insights report 2023, 2nd edition",
];

const TalentInsights = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full">

      {/* HERO */}
      <section className="bg-[#0f2147] text-white py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-5 grid md:grid-cols-2 gap-12 items-center">

          <div>
            <p className="text-sm opacity-70 mb-4">
              home / hr news / workforce insights / talent insights
            </p>

            <h1 className="text-4xl font-semibold mb-6 leading-snug">
              spineor india talent
              <span className="block">insight reports.</span>
            </h1>

            <p className="text-gray-300 max-w-md leading-relaxed">
              The Spineor India Talent Insight Reports are based on
              Spineor's data collected over a period of a six-month period,
              twice a year. The reports analyze talent trends across a
              comprehensive representation of major cities across Tier-1
              cities, Tier-2 cities, and 197 industries across India.
            </p>
          </div>

          {/* Person-group icon graphic */}
          <div className="flex justify-center items-center">
            <svg
              viewBox="0 0 220 160"
              className="w-56 h-40 opacity-90"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Left person */}
              <circle cx="60" cy="48" r="20" stroke="#60a5fa" strokeWidth="4" />
              <path
                d="M20 140 C20 108 40 92 60 92 C80 92 100 108 100 140"
                stroke="#60a5fa"
                strokeWidth="4"
                strokeLinecap="round"
              />
              {/* Middle person (taller / front) */}
              <circle cx="110" cy="42" r="22" stroke="#60a5fa" strokeWidth="4" />
              <path
                d="M65 148 C65 112 85 95 110 95 C135 95 155 112 155 148"
                stroke="#60a5fa"
                strokeWidth="4"
                strokeLinecap="round"
              />
              {/* Right person */}
              <circle cx="160" cy="48" r="20" stroke="#60a5fa" strokeWidth="4" />
              <path
                d="M120 140 C120 108 140 92 160 92 C180 92 200 108 200 140"
                stroke="#60a5fa"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </div>

        </div>
      </section>



      {/* REPORT ACCORDION */}
      <section className="max-w-7xl mx-auto px-4 lg:px-5 py-10 md:py-16 grid md:grid-cols-2 gap-12">

        <h3 className="text-lg font-semibold text-gray-800">
          spineor india talent<br />Insight reports.
        </h3>

        <div className="space-y-0">
          {reports.map((report, index) => (
            <div
              key={index}
              className="border-b cursor-pointer"
              onClick={() => toggleAccordion(index)}
            >
              <div className="flex justify-between items-center py-4 px-1">
                <p className="text-gray-700 text-sm pr-4">{report}</p>
                <span className="text-blue-500 text-lg flex-shrink-0">
                  {openIndex === index ? (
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

              {openIndex === index && (
                <div className="pb-4 px-1">
                  <p className="text-gray-500 text-sm mb-3">
                    Download the full Spineor India Talent Insights report.
                  </p>
                  <button className="border border-blue-600 text-blue-600 text-sm px-5 py-1.5 hover:bg-blue-600 hover:text-white transition-colors">
                    download now
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

      </section>



      {/* 2022 REPORT CARDS */}
      <section className="max-w-7xl mx-auto px-4 lg:px-5 py-10 md:py-16">

        <h2 className="text-2xl font-semibold mb-8 text-gray-800">
          spineor talent trends report - 2022
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          {/* First edition — image card */}
          <div className="relative rounded-lg overflow-hidden shadow-md">
            <img
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80"
              alt="first edition"
              className="w-full h-[260px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-4 left-4 text-white font-medium text-sm tracking-wide">
              first edition
            </div>
          </div>

          {/* Second edition — dark text card */}
          <div className="bg-[#0f2147] text-white rounded-lg p-8 flex flex-col justify-between min-h-[260px]">
            <div>
              <p className="text-blue-400 text-sm font-medium mb-3">second edition</p>
              <p className="text-gray-200 leading-relaxed text-sm">
                The Second Edition of Spineor Talent Trends Report 2022
                covers insights across the talent needs of the IT, BFSI, Retail,
                Telecom, Energy & Oil Gas, and Construction. It contains an in-depth
                view of current and emerging talent requirements in these
                industries, and how you can recruit — successfully.
              </p>
            </div>
            <div className="mt-6">
              <button className="border border-white text-white text-sm px-6 py-2 hover:bg-white hover:text-[#0f2147] transition-colors">
                download now
              </button>
            </div>
          </div>

        </div>

      </section>



      {/* NEWSLETTER CTA */}
      <section className="grid md:grid-cols-2 min-h-[400px]">

        <div className="relative overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80"
            alt="workforce insights newsletter"
            className="w-full h-full object-cover min-h-[300px]"
          />
          {/* Blue circle overlay */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-48 h-48 rounded-full border-[6px] border-blue-500 opacity-60" />
          </div>
        </div>

        <div className="bg-gray-100 p-12 md:p-16 flex flex-col justify-center">
          <h2 className="text-3xl font-semibold mb-6 text-gray-800 leading-snug">
            workforce insights
            delivered to your inbox.
          </h2>

          <p className="text-gray-600 mb-8 leading-relaxed text-sm">
            Want to reduce your turnover rate, improve your company culture,
            or be inspired on improving employability for young people? Sign
            up to the monthly workforce insights newsletter and stay up-to-date
            with the latest culture, attraction, women in work, age, trends
            and reports for business leaders across the globe.
          </p>

          <div>
            <button className="border border-blue-600 text-blue-600 px-8 py-2 hover:bg-blue-600 hover:text-white transition-colors">
              subscribe
            </button>
          </div>
        </div>

      </section>

    </div>
  );
};

export default TalentInsights;
