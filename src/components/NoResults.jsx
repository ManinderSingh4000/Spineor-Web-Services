import React from "react";

const NoResults = ({
  title = "no results found",
  message = "We did not find any jobs with these filters. You may want to change your filter criteria to get more results. The following actions may help:",
  suggestions = [
    "consider removing some of the filters you have applied.",
    "try a different province or city from the location list.",
    "change the job title or keywords and check if it was spelled correctly.",
  ],
}) => {
  return (
    <section className="bg-[#f5f6f7] py-12">
      <div className="max-w-7xl mx-auto px-4 lg:px-5 py-10 md:py-16 flex gap-10 flex-col md:flex-row">

        {/* LEFT TITLE */}
         <h2 className="text-[26px] tracking-[-1px] leading-[30px] w-full md:w-[calc(13/58*100%)] text-[#0f1941]">
          {title}
        </h2>

        {/* RIGHT CONTENT */}
        <div className="flex-1 pr-[calc((3+2)/18*100%)]">

          <p className="text-lg tracking-normal leading-[30px] mb-[30px]">{message}</p>

          <ul className="flex flex-col gap-[10px]">
            {suggestions.map((item, i) => (
              <li key={i} className="text-lg tracking-normal leading-[30px] flex gap-3 items-center ">
                <svg xmlns="http://www.w3.org/2000/svg" className="fill-[#6ba5b4] min-w-[20px]" viewBox="0 0 20 20" width="20" height="20"><path d="M7.6472,15.999 C7.3972,15.999 7.1462,15.905 6.9532,15.719 L1.3052,10.265 C0.9082,9.881 0.8972,9.247 1.2802,8.851 C1.6652,8.454 2.2982,8.441 2.6942,8.825 L7.6472,13.608 L17.3052,4.279 C17.7022,3.898 18.3362,3.907 18.7192,4.305 C19.1022,4.701 19.0912,5.335 18.6942,5.719 L8.3412,15.719 C8.1482,15.905 7.8972,15.999 7.6472,15.999"/></svg>
                <span>{item}</span>
              </li>
            ))}
          </ul>

        </div>

      </div>
    </section>
  );
};

export default NoResults;