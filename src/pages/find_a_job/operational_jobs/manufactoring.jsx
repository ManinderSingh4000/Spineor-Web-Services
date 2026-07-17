import React, { useState } from "react";
import Job_Search_Bar from "../Job_search_bar";
import Job_Filter_With_Location from "../Job_Filter_With_Location";
import Similar_Jobs from "../../../components/SavedSearchBanner.jsx"
import Engineering_Jobs_Section from "./Engineering_Jobs_Section";


const Manufactor = () => {
  const [open, setOpen] = useState(null);
  
    const accordionItems = [
      "mechanical engineer",
      "civil engineer",
      "electrical engineer",
      "other engineering roles",
    ];
  return (

    <>
    {/* <ManufacturingSkilled/> */}
     <div className="w-full">

      <Job_Search_Bar/>
      <Job_Filter_With_Location/>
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
      
      <section className="max-w-7xl mx-auto px-4 lg:px-5 py-10 md:py-16 flex gap-10 flex-col md:flex-row">
        <h2 className="text-[26px] tracking-[-1px] leading-[30px] w-full md:w-[calc(13/58*100%)] text-[#0f1941]">
          no results found
        </h2>
        <div className=" pr-[calc((3+2)/18*100%)]">
          <p className="text-lg tracking-normal leading-[30px] mb-[30px]">
            We did not find any jobs with these filters. You may want to change your filter criteria to get more results. The following actions may help:
          </p>
          <ul className="flex flex-col gap-[10px]">
            <li className="text-lg tracking-normal leading-[30px] flex gap-3 items-center "><svg xmlns="http://www.w3.org/2000/svg" className="fill-[#6ba5b4]" viewBox="0 0 20 20" width="20" height="20"><path d="M7.6472,15.999 C7.3972,15.999 7.1462,15.905 6.9532,15.719 L1.3052,10.265 C0.9082,9.881 0.8972,9.247 1.2802,8.851 C1.6652,8.454 2.2982,8.441 2.6942,8.825 L7.6472,13.608 L17.3052,4.279 C17.7022,3.898 18.3362,3.907 18.7192,4.305 C19.1022,4.701 19.0912,5.335 18.6942,5.719 L8.3412,15.719 C8.1482,15.905 7.8972,15.999 7.6472,15.999"/></svg> consider removing some of the filters you have applied.</li>
            <li className="text-lg tracking-normal leading-[30px] flex gap-3 items-center"><svg xmlns="http://www.w3.org/2000/svg" className="fill-[#6ba5b4]" viewBox="0 0 20 20" width="20" height="20"><path d="M7.6472,15.999 C7.3972,15.999 7.1462,15.905 6.9532,15.719 L1.3052,10.265 C0.9082,9.881 0.8972,9.247 1.2802,8.851 C1.6652,8.454 2.2982,8.441 2.6942,8.825 L7.6472,13.608 L17.3052,4.279 C17.7022,3.898 18.3362,3.907 18.7192,4.305 C19.1022,4.701 19.0912,5.335 18.6942,5.719 L8.3412,15.719 C8.1482,15.905 7.8972,15.999 7.6472,15.999"/></svg>have you searched for jobs in a specific location? consider expanding the range around the location.</li>
            <li className="text-lg tracking-normal leading-[30px] flex gap-3 items-center"><svg xmlns="http://www.w3.org/2000/svg" className="fill-[#6ba5b4]" viewBox="0 0 20 20" width="20" height="20"><path d="M7.6472,15.999 C7.3972,15.999 7.1462,15.905 6.9532,15.719 L1.3052,10.265 C0.9082,9.881 0.8972,9.247 1.2802,8.851 C1.6652,8.454 2.2982,8.441 2.6942,8.825 L7.6472,13.608 L17.3052,4.279 C17.7022,3.898 18.3362,3.907 18.7192,4.305 C19.1022,4.701 19.0912,5.335 18.6942,5.719 L8.3412,15.719 C8.1482,15.905 7.8972,15.999 7.6472,15.999"/></svg>change the job title or keywords and check if it was spelled correctly.</li>
          </ul>
        </div>
      </section>

      <section className="bg-[#ffb511]">
        <Similar_Jobs/>
      </section>

      {/* JOB RESULT */}
      <section className="">
        <Engineering_Jobs_Section/>
      </section>
    </div>
    </>
  )
}

export default Manufactor;
