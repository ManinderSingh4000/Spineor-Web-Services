import React, { useState } from "react";
import { Link } from "react-router-dom";

const Accordion = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };
  return (
    <div className="py-10 md:py-16 mb-5">
          <div className="max-w-7xl mx-auto px-4 lg:px-5">
            <div className="flex gap-10 flex-col md:flex-row">
              <h3 className="text-[26px] tracking-[-1px] leading-[30px] w-full md:w-[calc(18/58*100%)]">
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
                        <svg
                          stroke="currentColor"
                          fill="currentColor"
                          strokeWidth="0"
                          viewBox="0 0 512 512"
                          height="32px"
                          width="32px"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            fill="none"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="48"
                            d="m112 184 144 144 144-144"
                          />
                        </svg>
                      </span>
                    </div>

                    {openIndex === i && (
                      <div className="pb-6">
                        <p className="text-lg leading-[30px] mb-7">
                          Mechanical Engineers play a key role in designing and developing mechanical systems that enhance products and processes. Learn more about being a mechanical engineer here. {item}.
                        </p>
                        <Link
                          to="/jobs"
                          className="inline-flex items-center justify-center h-[60px] min-w-[120px] text-lg leading-[56px] rounded-full px-8 border-2 border-[#2175d9] text-[#2175d9] hover:bg-[#175197] hover:text-[#fff]"
                        >
                          {item} jobs
                        </Link>
                      </div>
                    )}
                  </div>
                ))}

              </div>
            </div>
          </div>
        </div>
  );
}
export default Accordion;