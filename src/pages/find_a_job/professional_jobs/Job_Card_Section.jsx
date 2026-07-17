import React from "react";

const Job_Card_Section = ({ jobs = [] }) => {
  return (
    <section className="max-w-6xl mx-auto px-6 py-8">

      <div className="grid md:grid-cols-3 gap-5">

        {jobs.map((job, i) => (
          <div
            key={i}
            className="bg-[#f4f5f7] rounded-lg p-5 hover:shadow-sm transition"
          >

            {/* HEADER */}
            <div className="flex justify-between items-start mb-3">

              <h3 className="text-[#2f6db5] text-sm font-medium leading-snug">
                {job.title}
              </h3>

              <span className="text-gray-400 text-lg cursor-pointer">
                ♡
              </span>

            </div>

            {/* DETAILS */}
            <div className="text-[#5c6b80] text-xs space-y-2 mb-6">

              <div className="flex items-center gap-2">
                📍 <span>{job.location}</span>
              </div>

              <div className="flex items-center gap-2">
                💼 <span>{job.type}</span>
              </div>

            </div>

            {/* FOOTER */}
            <div className="flex justify-between items-center text-xs text-gray-500">

              <span>{job.date}</span>

              <span className="cursor-pointer">ⓘ</span>

            </div>

          </div>
        ))}

      </div>

      {/* LOAD MORE */}
      <div className="flex flex-col items-center mt-10">

        <div className="w-48 h-1 bg-gray-300 rounded-full mb-3">
          <div className="w-24 h-1 bg-[#4a86e8] rounded-full"></div>
        </div>

        <button className="border border-gray-400 px-4 py-1 text-sm rounded">
          view 15 more
        </button>

      </div>

    </section>
  );
};

export default Job_Card_Section;