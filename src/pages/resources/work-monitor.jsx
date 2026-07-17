import React, { useState } from "react";

const reports = [
  "workmonitor report 2026 - global edition",
  "workmonitor report 2025 - india edition",
  "workmonitor report 2024 - india edition",
  "workmonitor report 2024 - global edition",
  "workmonitor report 2023 - India edition",
  "workmonitor report 2023 - global edition",
];

const WorkMonitor = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full">

      {/* HERO */}
      <section className="bg-[#0f2147] text-white py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-5">

          <p className="text-xs opacity-60 mb-5 tracking-wide">
            home &rsaquo; hr news &rsaquo; workforce insights &rsaquo; workmonitor
          </p>

          <h1 className="text-4xl font-semibold mb-5 leading-snug">
            spineor workmonitor
            <span className="text-blue-400 block">reports.</span>
          </h1>

          <p className="text-gray-300 max-w-md leading-relaxed text-sm">
            The study conceptualizes and measures the gap between
            the reality and the wishes of the global workforce
            and tracks how this changes over time.
          </p>

        </div>
      </section>



      {/* DESCRIPTION */}
      <section className="bg-[#f5f0e8] py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-5 grid md:grid-cols-2 gap-12 items-start">

          <h3 className="text-base font-semibold text-gray-800">
            what's in the<br />workmonitor reports.
          </h3>

          <p className="text-gray-600 leading-relaxed text-sm">
            The Spineor Workmonitor Reports reflects that for the past 21 years our Workmonitor
            research has captured the voice of the global workforce to show that people's needs are
            broad, dynamic and evolving with the labor market and economy. It's exciting to see how
            much has changed in just the past three years.
          </p>

        </div>
      </section>



      {/* REPORT ACCORDION */}
      <section className="max-w-7xl mx-auto px-4 lg:px-5 py-10 md:py-16 grid md:grid-cols-2 gap-12">

        <h3 className="text-base font-semibold text-gray-800">
          spineor workmonitor<br />reports.
        </h3>

        <div>
          {reports.map((report, index) => (
            <div
              key={index}
              className="border-b cursor-pointer"
              onClick={() => toggleAccordion(index)}
            >
              <div className="flex justify-between items-center py-4 gap-4">
                <p className="text-gray-700 text-sm">{report}</p>

                <span className="text-blue-500 flex-shrink-0">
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
                <div className="pb-4">
                  <p className="text-gray-500 text-sm mb-3 leading-relaxed">
                    Download the complete workmonitor report.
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
            <div className="w-56 h-56 rounded-full border-[10px] border-blue-500 opacity-50" />
          </div>
        </div>

        <div className="bg-gray-50 p-12 md:p-16 flex flex-col justify-center">
          <h2 className="text-3xl font-semibold mb-5 text-gray-800 leading-snug">
            workforce insights
            delivered to your inbox.
          </h2>

          <p className="text-gray-500 mb-8 leading-relaxed text-sm">
            Want to reduce your turnover rate, improve your company culture, or be inspired on improving
            employability for young people? Sign up to the monthly workforce insights newsletter and stay
            up to date with the latest recruitment and labor market news, tips, trends and reports for
            business leaders across the globe.
          </p>

          <div>
            <button className="border border-gray-700 text-gray-700 text-sm px-8 py-2 hover:bg-gray-700 hover:text-white transition-colors">
              subscribe
            </button>
          </div>
        </div>

      </section>

    </div>
  );
};

export default WorkMonitor;
