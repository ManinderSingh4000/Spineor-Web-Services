import React, { useState } from "react";

const surveys = [
  "2020 vs. 2025 – have we accelerated action for women in the workforce?",
  "india's on-demand workforce: evolving expectations and employer imperatives.",
  "AI and disability equity: bridging gaps, empowering inclusion",
  "AI and workplace equity",
  "quiet hiring pulse survey",
  "4-day work week",
  "spineor india workmonitor survey",
];

const TalentPulse = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full">

      {/* HERO */}
      <section className="bg-[#f5f0e8] py-14">
        <div className="max-w-7xl mx-auto px-4 lg:px-5 grid md:grid-cols-2 items-center">

          <div>
            <p className="text-xs text-gray-400 mb-5 tracking-wide">
              home &rsaquo; hr news &rsaquo; workforce insights &rsaquo; talent pulse surveys
            </p>

            <h1 className="text-4xl font-semibold text-gray-800">
              talent pulse survey.
            </h1>
          </div>

          {/* Spineor-style brand mark icon */}
          <div className="flex justify-end items-center pr-8">
            <svg
              viewBox="0 0 100 130"
              className="w-20 h-28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Arc / partial circle — blue */}
              <path
                d="M 20 55 A 38 38 0 1 1 75 55"
                stroke="#4a90d9"
                strokeWidth="9"
                strokeLinecap="round"
                fill="none"
              />
              {/* Horizontal arm — blue */}
              <line
                x1="57"
                y1="55"
                x2="90"
                y2="55"
                stroke="#4a90d9"
                strokeWidth="9"
                strokeLinecap="round"
              />
              {/* Vertical stem — dark navy */}
              <line
                x1="20"
                y1="55"
                x2="20"
                y2="122"
                stroke="#0f2147"
                strokeWidth="9"
                strokeLinecap="round"
              />
            </svg>
          </div>

        </div>
      </section>



      {/* ACCORDION */}
      <section className="max-w-7xl mx-auto px-4 lg:px-5 py-10 md:py-16 grid md:grid-cols-2 gap-12">

        <h3 className="text-base font-semibold text-gray-800">
          talent pulse surveys.
        </h3>

        <div>
          {surveys.map((survey, index) => (
            <div
              key={index}
              className="border-b cursor-pointer"
              onClick={() => toggleAccordion(index)}
            >
              <div className="flex justify-between items-start py-4 gap-4">
                <p className="text-gray-700 text-sm leading-snug">
                  {survey}
                </p>

                <span className="text-blue-500 flex-shrink-0 mt-0.5">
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
                    Download the full talent pulse survey report.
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

    </div>
  );
};

export default TalentPulse;
