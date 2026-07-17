import React, { useMemo, useState } from "react";
import Similar_Jobs from "../../components/SavedSearchBanner.jsx";
import Job_Search_Bar from "./Job_search_bar";
import jobs from "../../data/jobs";
import { Link } from "react-router-dom";
import InfoIcon from "../../layouts/svg/infoIcon";
import { DEFAULT_SEARCH_VALUES, filterJobsBySearch } from "../../utils/filterJobs";

const ContractRoles = () => {
  const [filters, setFilters] = useState({
    ...DEFAULT_SEARCH_VALUES,
  });

  const filteredJobs = useMemo(
    () =>
      filterJobsBySearch(
        jobs.filter((j) => (j.type || "").toLowerCase() === "contract"),
        filters,
      ),
    [filters],
  );

  const handleSearch = (form) => {
    setFilters((prev) => ({
      ...prev,
      keyword: form?.keyword ?? "",
      location: form?.location ?? "",
      country: form?.country ?? prev.country,
    }));
  };

  const clearAll = () => {
    setFilters({ ...DEFAULT_SEARCH_VALUES });
  };

  return (
    <div className="w-full">

      <Job_Search_Bar
        onSearch={handleSearch}
        onChange={handleSearch}
        autoSearch
        defaultValues={filters}
        jobCount={filteredJobs.length}
      />

      <section className="max-w-7xl mx-auto px-4 lg:px-5 py-10">
        <div className="flex items-center gap-3 flex-wrap text-sm">
          <span className="text-gray-700">selected filters:</span>
          <span className="inline-flex items-center gap-2 bg-[#eef1f6] text-[#0f1941] pl-2.5 pr-3 min-h-[25px] rounded-full">
            Contract
          </span>
          {(filters.keyword || "").trim() && (
            <span className="inline-flex items-center gap-2 bg-[#eef1f6] text-[#0f1941] pl-2.5 pr-3 min-h-[25px] rounded-full">
              keyword: {filters.keyword.trim()}
            </span>
          )}
          {(filters.location || "").trim() && (
            <span className="inline-flex items-center gap-2 bg-[#eef1f6] text-[#0f1941] pl-2.5 pr-3 min-h-[25px] rounded-full">
              location: {filters.location.trim()}
            </span>
          )}
          <button
            type="button"
            onClick={clearAll}
            className="text-blue-600 underline ml-auto"
          >
            clear all
          </button>
        </div>
      </section>

      <section className="bg-[#f3f3f3] pt-2.5 pb-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-5">
          {filteredJobs.length === 0 ? (
            <div className="py-10 md:py-16">
              <h2 className="text-[26px] tracking-[-1px] leading-[30px] text-[#0f1941] mb-4">
                no results found
              </h2>
              <p className="text-lg tracking-normal leading-[30px]">
                We did not find any jobs with these filters. Try changing keyword/location.
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredJobs.map((job) => (
                <Link
                  key={job.id}
                  to={`/job-details/${job.id}`}
                  className="bg-[#fff] rounded-xl p-7.5 border-2 border-transparent hover:border-[#194a89] transition min-h-[290px] flex flex-col"
                >
                  <div className="flex justify-between items-center mb-5 gap-4">
                    <h3 className="text-[20px] tracking-normal leading-[30px] text-[#194a89]">
                      {job.title}
                    </h3>
                    {/* Save icon hidden — auth backend not available */}
                  </div>

                  <div className="text-[#5c6b80] space-y-2 text-sm mb-8">
                    <div className="flex items-center gap-2 text-base">
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-base">
                      <span>{job.type}</span>
                    </div>
                    {job.salary && (
                      <div className="text-base">
                        <span className="inline-flex items-center px-3 py-1 rounded-md bg-[#2175d91a] text-[#1a2b49]">
                          {job.salary}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex justify-between items-center text-sm text-gray-500 mt-auto">
                    <span className="text-lg tracking-normal leading-7 text-[#6c738d]">
                      {job.date}
                    </span>
                    <span className="cursor-pointer"><InfoIcon className="max-w-6 stroke-gray-400" /></span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="bg-yellow-400">

      <Similar_Jobs/>
        
      </section>

    </div>
  );
};

export default ContractRoles;
