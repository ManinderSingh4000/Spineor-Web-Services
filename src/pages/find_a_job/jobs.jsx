import React from "react";
import Job_Search_Bar from "./Job_search_bar";
import Similar_Jobs from "../../components/SavedSearchBanner.jsx";

const jobs = Array.from({ length: 18 }, (_, i) => ({
  title: `job role ${i + 1}`,
  location: "toronto, ontario",
  type: "permanent",
  date: "17 march 2026",
}));

const Jobs = () => {
  return (
    <div className="w-full">

      {/* SEARCH BAR */}
      <Job_Search_Bar/>



      {/* HEADER + FILTERS */}
      <section className="max-w-7xl mx-auto px-4 lg:px-5 py-8">

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg lg:text-xl font-medium">
            947 permanent jobs found for you.
          </h2>

          <div className="text-sm hidden md:flex">
            sort: <span className="font-medium">date</span>
          </div>
        </div>


        {/* FILTERS */}
        <div className="flex flex-wrap gap-3 mb-4">

          <button className="border px-4 py-1 rounded-full">
            location
          </button>

          <button className="bg-[#0f2147] text-white px-4 py-1 rounded-full">
            job types
          </button>

          <button className="border px-4 py-1 rounded-full">
            professional field
          </button>

          <button className="border px-4 py-1 rounded-full">
            all filters
          </button>

        </div>


        {/* SELECTED FILTER */}
        <div className="flex flex-wrap gap-2 mb-6 text-sm">

          <span className="bg-gray-200 px-3 py-1 rounded-full">
            permanent ✕
          </span>

          <button className="text-blue-600 ml-2">
            clear all
          </button>

        </div>


        <div className="flex justify-end mb-6">
          <button className="bg-blue-500 text-white px-4 py-2 rounded">
            save this search & get alerts
          </button>
        </div>

      </section>



      {/* JOB GRID */}
      <section className="max-w-7xl mx-auto px-4 lg:px-5 pb-10 grid md:grid-cols-3 gap-6">

        {jobs.map((job, index) => (
          <div
            key={index}
            className="border rounded-lg p-5 hover:shadow-md transition bg-white"
          >

            <div className="flex justify-between items-start mb-3">
              <h3 className="text-blue-600 font-medium">
                {job.title}
              </h3>
              <span className="text-gray-400">♡</span>
            </div>

            <div className="text-sm text-gray-600 space-y-1 mb-6">
              <div>📍 {job.location}</div>
              <div>💼 {job.type}</div>
            </div>

            <div className="flex justify-between text-xs text-gray-500">
              <span>{job.date}</span>
              <span>ℹ</span>
            </div>

          </div>
        ))}

      </section>



      {/* PAGINATION */}
      <section className="text-center py-8">

        <p className="text-sm mb-4">
          30 of 947 jobs seen
        </p>

        <button className="border px-6 py-2 rounded">
          view 30 more
        </button>

      </section>



      {/* CTA */}
      <section className="bg-yellow-400 py-10 md:py-16">

        <Similar_Jobs/>

      </section>

    </div>
  );
};

export default Jobs;
