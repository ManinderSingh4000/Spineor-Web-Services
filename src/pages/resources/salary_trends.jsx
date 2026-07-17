import React, { useState } from "react";

const reports = [
  {
    year: "annual salary trends report - 2025-2026",
    description:
      "Our 2025-2026 salary trends report offers key insights into evolving compensation benchmarks and industry trends.",
    download: true,
  },
  {
    year: "annual salary trends report - 2024-2025",
    description:
      "Insights into compensation benchmarks across industries and job functions.",
  },
  {
    year: "annual salary trends report - 2023-2024",
    description:
      "Industry salary benchmarks and workforce compensation insights.",
  },
  {
    year: "annual salary trends report - 2022",
    description:
      "Historical analysis of salary growth and workforce demand.",
  },
  {
    year: "annual salary trends report - 2021",
    description:
      "Insights into salary trends across industries in India.",
  },
];

const SalaryTrends = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full">

      {/* HERO */}
      <section className="bg-[#0f2147] text-white py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-5">

          <p className="text-sm opacity-80 mb-4">
            home / hr news / workforce insights / salary trends
          </p>

          <h1 className="text-4xl font-semibold mb-6">
            latest salary trends reports and analysis.
          </h1>

          <p className="max-w-xl text-gray-300">
            Explore the latest salary trends with our comprehensive reports.
            Get valuable insights into salary data, industry benchmarks,
            and compensation trends to stay informed and make
            data-driven decisions.
          </p>

        </div>
      </section>



      {/* DESCRIPTION */}
      <section className="max-w-7xl mx-auto px-4 lg:px-5 py-10 md:py-16 grid md:grid-cols-2 gap-12">

        <h2 className="text-lg font-semibold text-gray-700">
          what's in the salary trends reports.
        </h2>

        <p className="text-gray-600 leading-7">
          The Spineor Salary Trends Reports reflects trends positively
          across locations, industries and functions, as Indian businesses
          surge confidently towards growth. It is both a barometer of
          Corporate India’s strong business performance – and,
          more importantly, of a future forward vision of building a
          resilient workforce.
        </p>

      </section>



      {/* REPORT ACCORDION */}
      <section className="max-w-7xl mx-auto px-4 lg:px-5 py-10 grid md:grid-cols-2 gap-12">

        <h3 className="text-lg font-semibold">
          spineor salary trends reports.
        </h3>

        <div className="space-y-4">

          {reports.map((report, index) => (

            <div
              key={index}
              className="border-b pb-4 cursor-pointer"
              onClick={() => toggleAccordion(index)}
            >

              <div className="flex justify-between items-center">

                <p className="text-gray-700 capitalize">
                  {report.year}
                </p>

                <span className="text-xl">
                  {openIndex === index ? "−" : "+"}
                </span>

              </div>

              {openIndex === index && (
                <div className="mt-4">

                  <p className="text-gray-500 text-sm mb-4">
                    {report.description}
                  </p>

                  {report.download && (
                    <button className="border border-blue-600 text-blue-600 px-5 py-2 text-sm">
                      download report
                    </button>
                  )}

                </div>
              )}

            </div>

          ))}

        </div>

      </section>

    </div>
  );
};

export default SalaryTrends;
