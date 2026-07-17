import React, { useState } from "react";

const Location_Filter_Popup = ({
  onApply,
  onClear,
  initialValues = {
    location: "",
    range: "10 km",
  },
}) => {
  const [location, setLocation] = useState(initialValues.location);
  const [range, setRange] = useState(initialValues.range);

  return (
    <div className="absolute top-12 left-0 z-50">

      {/* POPUP BOX */}
      <div className="w-[320px] bg-[#e9e6df] rounded-lg shadow-xl p-5 relative">

        {/* Triangle */}
        <div className="absolute -top-2 left-6 w-4 h-4 bg-[#e9e6df] rotate-45"></div>

        {/* Title */}
        <h2 className="text-lg font-semibold text-[#1a2b49] mb-4">
          location & range
        </h2>

        {/* WHERE */}
        <div className="mb-4">
          <label className="text-sm text-[#1a2b49]/80 mb-1 block">
            where
          </label>

          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="city, state or postcode"
            className="w-full h-10 px-3 rounded-md bg-white border border-gray-300 text-[#1a2b49] placeholder:text-gray-400 focus:outline-none"
          />
        </div>

        {/* CURRENT LOCATION */}
        <div className="flex items-center gap-2 text-sm text-[#1a2b49] mb-4 cursor-pointer hover:underline">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 2l4 9-9 4 4-9 9-4z"
            />
          </svg>

          <span>use current location</span>
        </div>

        {/* RANGE */}
        <div className="mb-4">
          <label className="text-sm text-[#1a2b49]/80 mb-1 block">
            range
          </label>

          <div className="relative">
            <select
              value={range}
              onChange={(e) => setRange(e.target.value)}
              className="w-full h-10 px-3 rounded-md bg-white border border-gray-300 text-[#1a2b49] appearance-none focus:outline-none"
            >
              <option>10 km</option>
              <option>20 km</option>
              <option>50 km</option>
            </select>

            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-500 text-sm">
              ▼
            </span>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="border-t border-gray-300 my-4"></div>

        {/* ACTIONS */}
        <div className="flex items-center justify-between">

          <button
            onClick={() => onApply && onApply({ location, range })}
            className="bg-[#4a86e8] hover:bg-[#3b73d1] text-white px-5 py-2 rounded-md text-sm font-medium transition"
          >
            show 0 jobs
          </button>

          <button
            onClick={() => {
              setLocation("");
              setRange("10 km");
              onClear && onClear();
            }}
            className="text-sm text-[#1a2b49] underline"
          >
            clear filter
          </button>

        </div>

      </div>
    </div>
  );
};

export default Location_Filter_Popup;