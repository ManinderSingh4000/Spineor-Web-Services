import React from "react";
import { Link } from "react-router-dom";
import jobs from "../../../data/jobs";

const Banking_Finance_Sales_Job = () => {
  const driveJobs = jobs.filter(
    (j) => (j.category || "").toLowerCase() === "banking_finance_sales_drive",
  );

  return (
    <div className="w-full">

      {/* HERO SECTION */}
      <section className="bg-[#0f2147] text-white py-10 md:py-16">

        <div className="max-w-7xl mx-auto px-4 lg:px-5 grid md:grid-cols-2 items-center">

          {/* LEFT */}
          <div>

            <p className="text-sm mb-4 opacity-80">
              home / job seekers / areas of expertise / banking finance and sales jobs
            </p>

            <h1 className="text-5xl font-semibold leading-tight mb-6">
              looking for a job in <br />
              banking sales?
            </h1>

            <p className="text-gray-300 mb-8 max-w-lg">
              Just clicked on our ad? That means you're looking for exciting career
              opportunities! Upload your resume in just 2 minutes & get noticed!
            </p>

            <Link
              to="/submit-a-resume"
              className="inline-flex border border-white px-6 py-3 rounded hover:bg-white hover:text-[#0f2147] transition"
            >
              upload resume
            </Link>

          </div>


          {/* RIGHT DESIGN */}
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

          <Link
            to="/jobs"
            className="inline-flex border border-blue-600 text-blue-600 px-6 py-3 rounded hover:bg-blue-600 hover:text-white transition"
          >
            apply now
          </Link>

        </div>

      </section>

      {/* OPEN ROLES */}
      <section className="bg-[#f3f3f3] py-14">
        <div className="max-w-7xl mx-auto px-4 lg:px-5">
          <div className="flex items-end justify-between gap-6 mb-8">
            <h2 className="text-3xl font-semibold">open roles</h2>
            <span className="text-sm text-gray-600">{driveJobs.length} jobs</span>
          </div>

          {driveJobs.length === 0 ? (
            <div className="bg-white border border-gray-200 rounded-xl p-6 text-gray-700">
              No open roles found. Please check back later.
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {driveJobs.map((job) => (
                <Link
                  key={job.id}
                  to={`/job-details/${job.id}`}
                  className="bg-white rounded-xl p-6 border-2 border-transparent hover:border-[#2175d9] transition min-h-[240px] flex flex-col"
                >
                <div className="flex justify-between items-start gap-4 mb-4">
                  <h3 className="text-lg font-semibold text-[#2175d9]">
                    {job.title}
                  </h3>
                  <span className="text-gray-400 text-[34px] leading-[30px] hover:text-[#e74536] cursor-pointer">
                    ♡
                  </span>
                </div>

                <div className="text-[#5c6b80] space-y-2 text-sm mb-6">
                  <div className="text-base">{job.location}</div>
                  <div className="text-base">{job.type}</div>
                  {job.salary && (
                    <div className="text-base">
                      <span className="inline-flex items-center px-3 py-1 rounded-md bg-[#2175d91a] text-[#1a2b49]">
                        {job.salary}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex justify-between items-center text-sm text-gray-500 mt-auto">
                  <span className="text-base text-[#6c738d]">{job.date}</span>
                  <span className="cursor-pointer">ℹ</span>
                </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

    </div>
  );
};

export default Banking_Finance_Sales_Job;