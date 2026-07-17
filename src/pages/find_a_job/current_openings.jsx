import React from "react";
import { Link } from "react-router-dom";
import Circle_Logo from "../../pages/find_a_job/Circle_Logo"
import jobs from "../../data/jobs";

const CurrentOpenings = () => {
  const openingJobs = jobs.filter(
    (j) => (j.category || "").toLowerCase() === "openings",
  );

  return (
    <div className="w-full">

      {/* HERO SECTION */}
      <section className="bg-[#0f2147] text-white py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-5 grid md:grid-cols-2 items-center">

          {/* LEFT */}
          <div>
            <p className="text-sm mb-4 opacity-80">
              home / find a job / current job openings
            </p>

            <h1 className="text-5xl font-semibold mb-4">
              current job openings.
            </h1>

            <p className="text-lg text-gray-300 max-w-lg">
              Explore our current job openings and join our dynamic team.
              We're looking for talented professionals across various fields
              to contribute to our exciting projects. Apply today and grow
              your career with us!
            </p>
          </div>

          {/* RIGHT (ICON CIRCLE) */}
          <div className="flex justify-center mt-10 md:mt-0">
            <Circle_Logo/>
          </div>

        </div>
      </section>



      {/* JOB LIST SECTION */}
      <section className="max-w-7xl mx-auto px-4 lg:px-5 py-10 md:py-16 grid md:grid-cols-3 gap-10">

        {/* LEFT LABEL */}
        <div>
          <h2 className="text-xl font-semibold">
            we're hiring.
          </h2>
        </div>

        {/* RIGHT LIST */}
        <div className="md:col-span-2 space-y-4">

          {openingJobs.map((job) => (
            <Link
              key={job.id}
              to={`/job-details/${job.id}`}
              className="flex justify-between items-center border-b py-4 group"
            >
              <span className="text-blue-600 text-lg group-hover:underline">
                {job.title}
              </span>

              <span className="text-blue-600 text-xl">
                →
              </span>
            </Link>
          ))}

        </div>

      </section>

    </div>
  );
};

export default CurrentOpenings;