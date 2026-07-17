// Banking.jsx
import React from "react";
import Job_Search_Bar from "../Job_search_bar";

import Similar_Jobs from "../../../components/SavedSearchBanner.jsx"
import NoResults from "../../../components/NoResults";

const Banking = () => {
  return (
    <div className="min-h-screen">
      <Job_Search_Bar/>
      {/* <Job_Filter_With_Location/> */}
      <section className="max-w-7xl mx-auto px-4 lg:px-5 ">

        {/* TOP BAR */}
        <div className="flex justify-between items-center pt-7.5 pb-5">
{/* 
          <h2 className="text-[26px] tracking-[-1px] leading-[30px]">
            2 chief executive officer jobs found for you.
          </h2>

          <div className="flex items-center gap-4 text-sm text-gray-600">

            {/* View Icons */}
            {/* <div className="flex gap-4">
              <span className="cursor-pointer text-[30px] h-[20px] leading-[15px]">≡</span>
              <span className="cursor-pointer text-[30px] h-[20px] leading-[15px]">▦</span>
            </div> */} 

            {/* Sort */}
            {/* <div className="flex gap-4"><span>sort: <span className="text-[#1a2b49] font-medium">date </span></span><svg className="w-5 h-5 transition-transform " xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.25a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z" clip-rule="evenodd"></path></svg>
            </div> */}

          {/* </div> */}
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
        <button className="bg-[#89bbe3] hover:bg-[#73aad7] text-white text-base px-4 rounded-md min-h-10 uppercase">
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

        {["business management", "managing directors", "chief executive officer"].map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-1 bg-[#eef1f6] text-[#0f1941] pl-2.5 min-h-[25px] rounded-full"
          >
            {item}
            <span className="cursor-pointer w-5 h-5 mr-[5px] text-center justify-center rounded-full flex items-center text-md hover:bg-[#2175d91a]"><b>×</b></span>
          </span>
        ))}

        <button className="text-blue-600 ml-auto text-base underline">
          clear all
        </button>

      </div>
      </div>
    </div>
      <NoResults/>
      <section className="bg-[#ffb511]">
        <Similar_Jobs/>
      </section>

    </div>
  );
};

export default Banking;
