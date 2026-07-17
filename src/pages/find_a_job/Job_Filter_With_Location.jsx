import React, { useState, useRef, useEffect } from "react";

const Job_Filter_With_Location = ({ onApply, onSaveSearch }) => {
  const [open, setOpen] = useState(false);
  const [location, setLocation] = useState("");
  const [range, setRange] = useState("10 km");

  const ref = useRef();

  // ✅ Close on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <section className="sticky top-0 bg-white">
      <div className="max-w-7xl mx-auto px-4 lg:px-5 py-6 flex justify-between items-center relative">
        {/* LEFT */}
        <div className="flex items-center text-sm" ref={ref}>

          <span className="mr-5 text-base leading-[25px]">filters:</span>

          {/* LOCATION BUTTON */}
          <div>
            <button
            onClick={() => setOpen((prev) => !prev)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full mr-2.5 border border-[#0f1941] transition
              ${open
                ? "bg-[#e8f0fe] text-[#184a88]"
                : "bg-white "
              }`}
          >
            location
            <span className={`text-xs transition ${open ? "rotate-180" : ""}`}>
              <svg class="w-5 h-5 transition-transform " xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.25a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z" clip-rule="evenodd"></path></svg>
            </span>
          </button>
            {/* 🔥 POPUP */}
          {open && (
            <div className="absolute top-full left-0 z-50">

              <div className="w-[320px] bg-[#f5f5f2] rounded-lg shadow-xl p-5 relative">

                {/* Arrow */}
                <div className="absolute -top-2 left-0 right-0 mx-auto w-4 h-4 bg-[#f5f5f2] rotate-45"></div>

                <h2 className="text-lg font-semibold text-[#1a2b49] mb-4">
                  location & range
                </h2>

                {/* WHERE */}
                <div className="mb-4">
                  <label className="text-sm mb-1 block">where</label>
                  <input
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="city, state or postcode"
                    className="w-full h-10 px-3 rounded-md bg-white border border-gray-300"
                  />
                </div>

                {/* USE CURRENT LOCATION */}
                <div className="flex items-center gap-2 text-sm mb-4 cursor-pointer hover:underline">
                  📍 <span>use current location</span>
                </div>

                {/* RANGE */}
                <div className="mb-4">
                  <label className="text-sm mb-1 block">range</label>

                  <select
                    value={range}
                    onChange={(e) => setRange(e.target.value)}
                    className="w-full h-10 px-3 rounded-md bg-white border border-gray-300"
                  >
                    <option>10 km</option>
                    <option>20 km</option>
                    <option>50 km</option>
                  </select>
                </div>

                {/* DIVIDER */}

                {/* ACTIONS */}
                <div className="flex items-center justify-between">

                  <button
                    onClick={() => {
                      onApply && onApply({ location, range });
                      setOpen(false);
                    }}
                    className="bg-[#4a86e8] text-white px-5 py-2 rounded-md"
                  >
                    show 0 jobs
                  </button>

                  <button
                    onClick={() => {
                      setLocation("");
                      setRange("10 km");
                    }}
                    className="text-sm underline"
                  >
                    clear filter
                  </button>

                </div>
              </div>
            </div>
          )}
          </div>
          

          {/* ALL FILTERS */}
          <button className="px-4 py-2 rounded-full border border-[#0f1941] ">
            all filters
          </button>

          

        </div>

        {/* RIGHT */}
        <button
          onClick={onSaveSearch}
          className="bg-[#4a86e8] hover:bg-[#3b73d1] text-white px-5 py-2 rounded-md text-sm"
        >
          save this search & get alerts
        </button>
      </div>
    </section>
  );
};

export default Job_Filter_With_Location;