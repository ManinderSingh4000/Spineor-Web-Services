import React, { useMemo, useState } from "react";
import Job_Search_Bar from "./Job_search_bar";
import Similar_Jobs from "../../components/SavedSearchBanner.jsx";
import jobs from "../../data/jobs";
import { Link } from "react-router-dom";

import { DEFAULT_SEARCH_VALUES, filterJobsBySearch } from "../../utils/filterJobs";

const CxoRoles = () => {
  const [filters, setFilters] = useState({
    ...DEFAULT_SEARCH_VALUES,
  });

  const cxoJobs = useMemo(
    () => jobs.filter((j) => (j.category || "").toLowerCase() === "cxo"),
    [],
  );

  const filteredJobs = useMemo(
    () => filterJobsBySearch(cxoJobs, filters),
    [filters, cxoJobs],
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

      {/* SEARCH BAR */}
      
      <Job_Search_Bar
        onSearch={handleSearch}
        onChange={handleSearch}
        autoSearch
        defaultValues={filters}
        jobCount={filteredJobs.length}
      />

      <section className="max-w-7xl mx-auto px-4 lg:px-5 ">

        {/* TOP BAR */}
        <div className="flex justify-between items-center pt-7.5 pb-5">

          <h2 className="text-[26px] tracking-[-1px] leading-[30px]">
            {filteredJobs.length} cxo jobs found for you.
          </h2>

          <div className="flex items-center gap-4 text-sm text-gray-600">

            {/* View Icons */}
            <div className="flex gap-4">
              <span className="cursor-pointer text-[30px] h-[20px] leading-[15px]">≡</span>
              <span className="cursor-pointer text-[30px] h-[20px] leading-[15px]">▦</span>
            </div>

            {/* Sort */}
            <div className="flex gap-4"><span>sort: <span className="text-[#1a2b49] font-medium">date </span></span><svg className="w-5 h-5 transition-transform " xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.25a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z" clip-rule="evenodd"></path></svg>
            </div>

          </div>
        </div>
      </section>
      <section className="sticky top-0 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-5 pt-7.5 pb-5 ">
          <div className="flex justify-between items-center mb-4">

          <div className="flex items-center text-sm">

            <span className="mr-5 text-base leading-[25px]">filters:</span>

            <button className="flex items-center gap-2 px-4 text-base py-2 rounded-full mr-2.5 border border-[#0f1941] bg-white">
              location 
              <span className="text-xs">
                <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.25a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z" clip-rule="evenodd"></path></svg>
              </span>
            </button>
            <button className="flex items-center gap-2 px-4 text-base py-2 rounded-full mr-2.5 border border-[#0f1941] bg-white">
              job types <span className="text-xs">
                <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.25a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z" clip-rule="evenodd"></path></svg>
              </span>
            </button>

            {/* ACTIVE FILTER */}
            <button className="flex items-center gap-2 p-2 text-base rounded-full mr-2.5 border border-[#0f1941] bg-[#0f1941] text-white">
              <span className="bg-[#2175d9] w-5 h-5 text-xs px-2 py-[2px] rounded-full">
                3
              </span>
              professional field <span className="text-xs">
                <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.25a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z" clip-rule="evenodd"></path></svg>
              </span>
            </button>

            <button className="px-4 py-2 rounded-full border text-base border-[#0f1941]">
              all filters
            </button>

          </div>

          {/* SAVE ALERT */}
          <button className="bg-[#89bbe3] hover:bg-[#73aad7] text-white text-base px-4 rounded-md min-h-10">
            save this search & get alerts
          </button>

          </div>
        </div>
      </section>
      <div>
        <div className="max-w-7xl mx-auto px-4 lg:px-5 pb-5 ">
           {/* SELECTED FILTERS */}
        <div className="flex items-center flex-wrap gap-2 text-sm">

          <span  className="mr-5 text-base leading-[25px]">selected filters:</span>

          {["CXO"].map((item, i) => (
            <span
              key={i}
              className="flex items-center gap-1 bg-[#eef1f6] text-[#0f1941] pl-2.5 min-h-[25px] rounded-full"
            >
              {item}
              <span className="cursor-pointer w-5 h-5 mr-[5px] text-center justify-center rounded-full flex items-center text-md hover:bg-[#2175d91a]"><b>×</b></span>
            </span>
          ))}

          {(filters.keyword || "").trim() && (
            <span className="flex items-center gap-1 bg-[#eef1f6] text-[#0f1941] pl-2.5 min-h-[25px] rounded-full">
              keyword: {filters.keyword.trim()}
            </span>
          )}
          {(filters.location || "").trim() && (
            <span className="flex items-center gap-1 bg-[#eef1f6] text-[#0f1941] pl-2.5 min-h-[25px] rounded-full">
              location: {filters.location.trim()}
            </span>
          )}

          <button
            type="button"
            onClick={clearAll}
            className="text-blue-600 ml-auto text-base underline"
          >
            clear all
          </button>

        </div>
        </div>
      </div>

      <section className="bg-[#f3f3f3] pt-2.5 pb-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-5">
          <div className=" grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJobs.map((job) => (
              <Link
                key={job.id}
                to={`/job-details/${job.id}`}
                className="bg-[#fff] rounded-xl p-7.5 border-2 border-transparent hover:border-[#2175d9] transition min-h-[290px] flex flex-col"
              >

                {/* HEADER */}
                <div className="flex justify-between items-start mb-5 gap-4">

                  <h3 className="text-[20px] tracking-normal leading-[30px] text-[#2175d9]">
                    {job.title}
                  </h3>

                  <span className="text-gray-400 text-[44px] leading-[30px] hover:text-[#e74536] cursor-pointer">
                    ♡
                  </span>

                </div>

                {/* DETAILS */}
                <div className="text-[#5c6b80] space-y-2 text-sm mb-8">

                  <div className="flex items-center gap-2 text-base">
                    <span>
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z" stroke="#6c738d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M12 2C9.87827 2 7.84344 2.84285 6.34315 4.34315C4.84285 5.84344 4 7.87827 4 10C4 11.892 4.402 13.13 5.5 14.5L12 22L18.5 14.5C19.598 13.13 20 11.892 20 10C20 7.87827 19.1571 5.84344 17.6569 4.34315C16.1566 2.84285 14.1217 2 12 2Z" stroke="#6c738d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>
                    <span>{job.location}</span>
                  </div>

                  <div className="flex items-center gap-2 text-base mt-1 mb-2.5">
                    <span>
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M3.75 9.894C3.75 9.23096 4.01339 8.59507 4.48223 8.12623C4.95107 7.65739 5.58696 7.394 6.25 7.394H17.75C18.413 7.394 19.0489 7.65739 19.5178 8.12623C19.9866 8.59507 20.25 9.23096 20.25 9.894V17.5C20.25 18.163 19.9866 18.7989 19.5178 19.2678C19.0489 19.7366 18.413 20 17.75 20H6.25C5.58696 20 4.95107 19.7366 4.48223 19.2678C4.01339 18.7989 3.75 18.163 3.75 17.5V9.894Z" stroke="#6c738d" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M17.75 7.394H6.25C5.58696 7.394 4.95107 7.65739 4.48223 8.12623C4.01339 8.59507 3.75 9.23096 3.75 9.894V10.197C3.75 10.9926 4.06607 11.7557 4.62868 12.3183C5.19129 12.8809 5.95435 13.197 6.75 13.197H17.25C18.0456 13.197 18.8087 12.8809 19.3713 12.3183C19.9339 11.7557 20.25 10.9926 20.25 10.197V9.894C20.25 9.23096 19.9866 8.59507 19.5178 8.12623C19.0489 7.65739 18.413 7.394 17.75 7.394ZM8.603 5.5C8.603 5.10218 8.76104 4.72064 9.04234 4.43934C9.32364 4.15804 9.70517 4 10.103 4H13.897C14.2948 4 14.6764 4.15804 14.9577 4.43934C15.239 4.72064 15.397 5.10218 15.397 5.5V7.394H8.603V5.5Z" stroke="#6c738d" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>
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

                {/* FOOTER */}
                <div className="flex justify-between items-center text-sm text-gray-500 mt-auto">

                  <span className="text-lg tracking-normal leading-7 text-[#6c738d]">{job.date}</span>

                  <span className="cursor-pointer">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <path d="M12.713 16.713C12.9043 16.521 13 16.2833 13 16V12C13 11.7167 12.904 11.4793 12.712 11.288C12.52 11.0967 12.2827 11.0007 12 11C11.7173 10.9993 11.48 11.0953 11.288 11.288C11.096 11.4807 11 11.718 11 12V16C11 16.2833 11.096 16.521 11.288 16.713C11.48 16.905 11.7173 17.0007 12 17C12.2827 16.9993 12.5203 16.9043 12.713 16.713ZM12.713 8.712C12.9043 8.52067 13 8.28333 13 8C13 7.71667 12.904 7.47933 12.712 7.288C12.52 7.09667 12.2827 7.00067 12 7C11.7173 6.99933 11.48 7.09533 11.288 7.288C11.096 7.48067 11 7.718 11 8C11 8.282 11.096 8.51967 11.288 8.713C11.48 8.90633 11.7173 9.002 12 9C12.2827 8.998 12.5203 8.902 12.713 8.712ZM12 22C10.6167 22 9.31667 21.7373 8.1 21.212C6.88334 20.6867 5.825 19.9743 4.925 19.075C4.025 18.1757 3.31267 17.1173 2.788 15.9C2.26333 14.6827 2.00067 13.3827 2 12C1.99933 10.6173 2.262 9.31733 2.788 8.1C3.314 6.88267 4.02633 5.82433 4.925 4.925C5.82367 4.02567 6.882 3.31333 8.1 2.788C9.318 2.26267 10.618 2 12 2C13.382 2 14.682 2.26267 15.9 2.788C17.118 3.31333 18.1763 4.02567 19.075 4.925C19.9737 5.82433 20.6863 6.88267 21.213 8.1C21.7397 9.31733 22.002 10.6173 22 12C21.998 13.3827 21.7353 14.6827 21.212 15.9C20.6887 17.1173 19.9763 18.1757 19.075 19.075C18.1737 19.9743 17.1153 20.687 15.9 21.213C14.6847 21.739 13.3847 22.0013 12 22ZM12 20C14.2333 20 16.125 19.225 17.675 17.675C19.225 16.125 20 14.2333 20 12C20 9.76667 19.225 7.875 17.675 6.325C16.125 4.775 14.2333 4 12 4C9.76667 4 7.875 4.775 6.325 6.325C4.775 7.875 4 9.76667 4 12C4 14.2333 4.775 16.125 6.325 17.675C7.875 19.225 9.76667 20 12 20Z" fill="#6c738d"/>
                    </svg>
                  </span>

                </div>

              </Link>
            ))}
          </div>
        </div>

      </section>
      <section className="bg-yellow-400">

      <Similar_Jobs/>
        
      </section>
    </div>
  );
};

export default CxoRoles;
