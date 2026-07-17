import React, { useState } from "react";

const Engineering_Jobs_Section = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section className="bg-[#fff]">
      <div className="max-w-7xl mx-auto px-4 lg:px-5  py-10 md:py-16">

        {/* ================= ABOUT ================= */}
        <div className="flex gap-10 flex-col md:flex-row">

          <h3 className="text-[26px] tracking-[-1px] leading-[30px] w-full md:w-[calc(18/58*100%)] text-[#0f1941]">
            about engineering jobs
          </h3>

          <div className="flex-1">
            <p className="text-lg tracking-normal leading-[30px] mb-[30px]">Engineering in India is a vast sector offering numerous pathways for innovative minds. Whether your expertise lies in software, mechanical, electrical, or civil engineering, Spineor India partners with top companies to bring you roles that match your skill set. Explore positions offering career advancement, flexibility, and industry-leading packages. For career consultations, our team is ready to assist you every step of the way to fulfill your professional goals
            </p>
            <div>
              <h4 className="text-[20px] tracking-normal leading-[30px] mb-[10px]">
                engineering jobs by city
              </h4>

              <ul className="flex-col flex gap-2.5 mt-5 list-disc pl-5">
                <li className="text-lg "><span className="text-[#2175d9] underline">engineering jobs in Toronto</span></li>
                <li className=" text-lg "><span className=" text-[#2175d9] underline">engineering jobs in Delhi</span></li>
                <li className=" text-lg"><span className=" text-[#2175d9] underline">engineering jobs in Bengaluru</span></li>
                <li className=" text-lg "><span className=" text-[#2175d9] underline">engineering jobs in Vancouver</span></li>
              </ul>
            </div>
          </div>

        </div>
      </div>
        {/* ================= EARNING ================= */}
        <div className="bg-[#f3f3f3] py-10 md:py-16">
          <div className="max-w-7xl mx-auto px-4 lg:px-5">
            <div className="flex gap-10 flex-col md:flex-row">

              <h3 className="text-[26px] tracking-[-1px] leading-[30px] w-full md:w-[calc(18/58*100%)] text-[#0f1941]">
                earning potential in engineering
              </h3>
              <div className="flex-1">
                <p className="text-lg tracking-normal leading-[30px] mb-[30px]"> Explore the financial prospects in the engineering field with Spineor's comprehensive salary trends reports. These reports offer crucial insights into current salary data, industry benchmarks, and compensation trends, enabling you to make informed decisions in your career journey. Stay ahead of market dynamics by accessing our latest salary trends report.</p>
              </div>
            </div>
          </div>
        </div>

        {/* ================= BEST JOBS (ACCORDION) ================= */}
        <div className="py-10 md:py-16">
          <div className="max-w-7xl mx-auto px-4 lg:px-5">
          <div className="flex gap-10 flex-col md:flex-row">
            <h3 className="text-[26px] tracking-[-1px] leading-[30px] w-full md:w-[calc(18/58*100%)] text-[#0f1941]">
              best engineering jobs
            </h3>

            <div className="flex-1">

              {[
                "mechanical engineer",
                "civil engineer",
                "electrical engineer",
                "other engineering roles",
              ].map((item, i) => (
                <div
                  key={i}
                  className="border-b border-gray-300 cursor-pointer"
                  onClick={() => toggle(i)}
                >
                  <div className="flex justify-between items-center text-[26px] tracking-[-1px] leading-[30px] pt-5 pb-7">
                  
                    {item}
                    <span className={`w-7 h-7 transition ${openIndex === i ? "rotate-180" : ""}`}>
                      <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 512 512" height="32px" width="32px" xmlns="http://www.w3.org/2000/svg"><path fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="48" d="m112 184 144 144 144-144"></path></svg>
                    </span>
                  </div>

                  {openIndex === i && (
                    <div className="pb-6">
                      <p className="text-lg leading-[30px] mb-7">
                        Mechanical Engineers play a key role in designing and developing mechanical systems that enhance products and processes. Learn more about being a mechanical engineer here. {item}.
                      </p>
                      <button className="h-[60px] min-w-[120px] text-lg leading-[56px] rounded-full px-8 border-2 border-[#2175d9] text-[#2175d9] hover:bg-[#175197] hover:text-[#fff]">mechanical engineer jobs</button>
                    </div>
                  )}
                </div>
              ))}

            </div>
          </div>
          </div>
        </div>

        {/* ================= FAQ ================= */}
        <div className="bg-[#f3f3f3] py-10 md:py-16">
          <div className="max-w-7xl mx-auto px-4 lg:px-5">
          <div className="flex gap-10 flex-col md:flex-row">
            <h3 className="text-[26px] tracking-[-1px] leading-[30px] w-full md:w-[calc(18/58*100%)] text-[#0f1941]">
              want to find engineering jobs near you?
            </h3>
            <div className="flex-1">

              {[
                "how do I apply for an engineering job?",
                "does our agency offer job search tips in engineering?",
              ].map((item, i) => (
                <div
                  key={i}
                  className="border-b border-gray-300 pb-2 cursor-pointer"
                  onClick={() => toggle(i + 10)}
                >
                  <div className="flex justify-between items-center text-[26px] tracking-[-1px] leading-[30px] pt-5 pb-7">
                    {item}
                    <span className={`w-7 h-7 transition ${openIndex === i + 10 ? "rotate-180" : ""}`}>
                      <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 512 512" height="32px" width="32px" xmlns="http://www.w3.org/2000/svg"><path fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="48" d="m112 184 144 144 144-144"></path></svg>
                    </span>
                  </div>

                  {openIndex === i + 10 && (
                    
                    <div className="pb-6">
                      <p className="text-lg leading-[30px]">
                        Answer for: {item}
                      </p>
                    
                    </div>
                  )}
                </div>
              ))}

            </div>
          </div>
          </div>
        </div>

        {/* ================= EXPLORE LINKS ================= */}
        <div className="py-10 md:py-16">
          <div className="max-w-7xl mx-auto px-4 lg:px-5">
          <div className="flex gap-10 flex-col md:flex-row">
            <h3 className="text-[26px] tracking-[-1px] leading-[30px] w-full md:w-[calc(18/58*100%)] text-[#0f1941]">explore jobs in other fields
            </h3>
            <div className="flex-1">
              <ul className="flex-col flex gap-2.5 mt-5 list-disc pl-5">
                <li className="text-lg "><span className="text-[#2175d9] underline">retail jobs</span></li>
                <li className=" text-lg "><span className=" text-[#2175d9] underline">manufacturing jobs</span></li>
                <li className=" text-lg"><span className=" text-[#2175d9] underline">supply chain jobs</span></li>
                <li className=" text-lg "><span className=" text-[#2175d9] underline">banking jobs</span></li>
                <li className=" text-lg "><span className=" text-[#2175d9] underline">healthcare jobs</span></li>
                <li className=" text-lg "><span className=" text-[#2175d9] underline">hr jobs</span></li>
                <li className=" text-lg "><span className=" text-[#2175d9] underline">sales & marketing jobs</span></li>
              </ul>
              <button className="mt-4 h-[60px] min-w-[120px] text-lg leading-[56px] rounded-full px-8 border-2 border-[#2175d9] text-[#2175d9] hover:bg-[#175197] hover:text-[#fff]">
                view all jobs
              </button>
            </div>
          </div>
        </div>
        </div>

    </section>
  );
};

export default Engineering_Jobs_Section;