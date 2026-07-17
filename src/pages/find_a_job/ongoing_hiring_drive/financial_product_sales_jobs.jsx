

import React from "react";

const Banking_finance_sales_job = () => {
  return (
    <div className="w-full">

      {/* HERO SECTION */}
      <section className="bg-[#0f2147] text-white py-10 md:py-16">

        <div className="max-w-7xl mx-auto px-4 lg:px-5 grid md:grid-cols-2 items-center">

          {/* LEFT */}
          <div>

            <p className="text-sm mb-4 opacity-80">
              home / find a job / ongoing hiring drives / financial product sales jobs
            </p>

            <h1 className="text-5xl font-semibold leading-tight mb-6">
              looking for a job in <br />
              financial product <br />
              sales?
            </h1>

            <p className="text-gray-300 mb-8 max-w-lg">
              Just clicked on our ad? That means you're looking for exciting
              career opportunities! Upload your resume in just 2 minutes &
              get noticed!
            </p>

            <button className="border border-white px-6 py-3 rounded hover:bg-white hover:text-[#0f2147] transition">
              upload resume
            </button>

          </div>


          {/* RIGHT (DESIGN ELEMENT) */}
          <div className="flex justify-center mt-10 md:mt-0">

            <div className="relative w-64 h-64">

              <div className="absolute w-40 h-6 bg-purple-400 rotate-45 top-10 left-10 rounded-full"></div>
              <div className="absolute w-52 h-6 bg-purple-600 rotate-45 top-20 left-5 rounded-full"></div>
              <div className="absolute w-28 h-3 bg-purple-300 rotate-45 top-32 left-20 rounded-full"></div>

            </div>

          </div>

        </div>

      </section>



      {/* CTA SECTION */}
      <section className="bg-white py-10 md:py-16">

        <div className="max-w-7xl mx-auto px-4 lg:px-5 flex flex-col md:flex-row justify-between items-center gap-10">

          <h2 className="text-4xl font-semibold max-w-3xl leading-snug">
            It takes less than 2 minutes! Submit your resume & let top recruiters find you.
          </h2>

          <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded hover:bg-blue-600 hover:text-white transition">
            apply now
          </button>

        </div>

      </section>

    </div>
  );
};


export default Banking_finance_sales_job;