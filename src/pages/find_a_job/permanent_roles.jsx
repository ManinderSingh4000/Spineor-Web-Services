import React, { useEffect, useMemo, useState } from "react";
import FilterIcon from "../../layouts/svg/filterIcon";
// import HeaderWishlistIcon from "../../layouts/svg/headerWishlistIcon";
// import HeaderUserIcon from "../../layouts/svg/headerUserIcon";
import Job_Search_Bar from "./Job_search_bar";
import Similar_Jobs from "../../components/SavedSearchBanner.jsx";
import SearchableCombobox from "../../components/SearchableCombobox";
import jobs from "../../data/jobs";
import { Link, useSearchParams } from "react-router-dom";
import { filterJobsBySearch, parseJobsSearchParams } from "../../utils/filterJobs";
import { JOB_SORT_OPTIONS, sortJobs } from "../../utils/sortJobs";
import {
  buildLocationComboboxOptions,
} from "../../utils/jobLocations";

function FilterDropdown({ id, isOpen, onToggle, buttonClassName, trigger, panel, panelClassName = "w-[320px]" }) {
  return (
    <div className="relative mr-2.5" data-filter-dropdown>
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => onToggle(isOpen ? null : id)}
        className={buttonClassName}
      >
        {trigger}
      </button>
      {isOpen ? (
        <div className="absolute top-full left-0 z-50 pt-2" data-filter-dropdown>
          <div
            className={`${panelClassName} rounded-xl border border-gray-200 bg-white shadow-lg p-4 dark:border-slate-700 dark:bg-slate-900`}
          >
            {panel}
          </div>
        </div>
      ) : null}
    </div>
  );
}

const PermanentRoles = () => {
  const [searchParams] = useSearchParams();
  const urlSearch = parseJobsSearchParams(searchParams);
  const hasUrlSearch = Boolean(urlSearch.keyword.trim() || urlSearch.location.trim());

  const [filters, setFilters] = useState({
    keyword: urlSearch.keyword,
    location: urlSearch.location,
    country: urlSearch.country,
    types: hasUrlSearch ? [] : ["Permanent"],
    categories: [],
  });

  useEffect(() => {
    const fromUrl = parseJobsSearchParams(searchParams);
    const urlHasSearch = Boolean(fromUrl.keyword.trim() || fromUrl.location.trim());
    setFilters((prev) => ({
      ...prev,
      keyword: fromUrl.keyword,
      location: fromUrl.location,
      country: fromUrl.country,
      types: urlHasSearch ? [] : prev.types.length ? prev.types : ["Permanent"],
    }));
  }, [searchParams]);
  const [openFilterMenu, setOpenFilterMenu] = useState(null);
  const [sortBy, setSortBy] = useState("date-desc");

  useEffect(() => {
    if (!openFilterMenu) return undefined;
    const onPointerDown = (event) => {
      if (event.target.closest("[data-filter-dropdown]")) return;
      if (event.target.closest("[data-combobox-portal]")) return;
      setOpenFilterMenu(null);
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [openFilterMenu]);

  const typeOptions = useMemo(() => {
    const map = new Map();
    jobs.forEach((j) => {
      const t = (j.type || "").trim();
      if (t) map.set(t.toLowerCase(), t);
    });
    return Array.from(map.values()).sort((a, b) => a.localeCompare(b));
  }, []);

  const categoryOptions = useMemo(() => {
    const map = new Map();
    jobs.forEach((j) => {
      const c = (j.category || "").trim();
      if (c) map.set(c.toLowerCase(), c);
    });
    return Array.from(map.values()).sort((a, b) => a.localeCompare(b));
  }, []);

  const locationComboboxOptions = useMemo(() => buildLocationComboboxOptions(jobs), []);
  const categoryComboboxOptions = useMemo(
    () => [
      { value: "", label: "All fields" },
      ...categoryOptions.map((c) => ({ value: c, label: c })),
    ],
    [categoryOptions],
  );
  const typeComboboxOptions = useMemo(
    () => [
      { value: "", label: "All types" },
      ...typeOptions.map((t) => ({ value: t, label: t })),
    ],
    [typeOptions],
  );

  const filteredJobs = useMemo(
    () =>
      filterJobsBySearch(jobs, {
        keyword: filters.keyword,
        location: filters.location,
        country: filters.country,
        types: filters.types,
        categories: filters.categories,
      }),
    [filters.categories, filters.country, filters.keyword, filters.location, filters.types],
  );

  const sortedJobs = useMemo(
    () => sortJobs(filteredJobs, sortBy),
    [filteredJobs, sortBy],
  );

  const selectedChips = useMemo(() => {
    const chips = [];
    (filters.types || []).forEach((t) => {
      if ((t || "").trim()) chips.push(`type: ${(t || "").trim()}`);
    });
    (filters.categories || []).forEach((c) => {
      if ((c || "").trim()) chips.push(`category: ${(c || "").trim()}`);
    });
    if ((filters.keyword || "").trim()) chips.push(`keyword: ${filters.keyword.trim()}`);
    if ((filters.location || "").trim()) chips.push(`location: ${filters.location.trim()}`);
    return chips;
  }, [filters.categories, filters.keyword, filters.location, filters.types]);

  const handleSearch = (form) => {
    setFilters((prev) => ({
      ...prev,
      keyword: form?.keyword ?? "",
      location: form?.location ?? "",
      country: form?.country ?? prev.country,
    }));
  };

  const toggleArrayValue = (key, value) => {
    setFilters((prev) => {
      const next = new Set([...(prev[key] || [])]);
      if (next.has(value)) next.delete(value);
      else next.add(value);
      return { ...prev, [key]: Array.from(next) };
    });
  };

  const removeChip = (chip) => {
    if (chip.startsWith("type: ")) {
      const v = chip.slice("type: ".length);
      toggleArrayValue("types", v);
      return;
    }
    if (chip.startsWith("category: ")) {
      const v = chip.slice("category: ".length);
      toggleArrayValue("categories", v);
      return;
    }
    if (chip.startsWith("keyword: ")) {
      setFilters((prev) => ({ ...prev, keyword: "" }));
      return;
    }
    if (chip.startsWith("location: ")) {
      setFilters((prev) => ({ ...prev, location: "" }));
    }
  };

  const clearAll = () => {
    setFilters({
      keyword: "",
      location: "",
      country: "Canada",
      types: [],
      categories: [],
    });
  };

  return (
    <div className="w-full">

      {/* SEARCH BAR */}
      <Job_Search_Bar
        key={`${urlSearch.keyword}-${urlSearch.location}-${urlSearch.country}`}
        onSearch={handleSearch}
        onChange={handleSearch}
        autoSearch
        defaultValues={{
          keyword: filters.keyword,
          location: filters.location,
          country: filters.country,
        }}
        jobCount={filteredJobs.length}
        showBreadcrumb={false}
      />



      {/* HEADER + FILTERS */}
      <section className="max-w-7xl mx-auto px-4 lg:px-5 ">

        {/* TOP BAR */}
        <div className="flex justify-between items-center pt-7.5 pb-5">

          <h2 className="text-lg lg:text-xl font-medium">
            {filteredJobs.length} jobs found for you.
          </h2>

          <div className="flex items-center gap-4 text-sm text-gray-600">

            {/* View Icons */}
            <div className="gap-4 hidden md:flex">
              <span className="cursor-pointer text-[30px] h-[20px] leading-[15px]">≡</span>
              <span className="cursor-pointer text-[30px] h-[20px] leading-[15px]">▦</span>
            </div>

            {/* Sort */}
            <div className="hidden md:flex items-center gap-2 min-w-[210px]">
              <span className="shrink-0">sort:</span>
              <SearchableCombobox
                variant="compact"
                value={sortBy}
                onChange={setSortBy}
                options={JOB_SORT_OPTIONS}
                placeholder="Date (newest)"
                allowCustom={false}
                clearable={false}
                listMaxHeight="max-h-48"
              />
            </div>
          </div>
        </div>
      </section>
      <section className="sticky top-0 z-30 overflow-visible shadow-[0_0_10px_rgba(0,0,0,0.1)] md:shadow-none bg-[#F3F3F3] md:bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-5 pt-5 md:pt-7.5 pb-5 overflow-visible">
          <div className="md:hidden flex items-center">
             <div className="flex items-center gap-3 text-base leading-[25px] cursor-pointer">
              <span className="">
                <FilterIcon className="max-h-6" />
              </span> filter
            </div>
            {/* Auth icons hidden — no backend yet
            <div className="flex items-center gap-4 mr-4 ml-auto">
              <Link
                to="/saved_jobs"
                className="flex items-center group justify-center gap-1"
              > 
                <HeaderWishlistIcon className="max-w-5 stroke-[#444] group-hover:stroke-[#194a89]" />
                <span className="text-[#444] group-hover:text-[#194a89] hidden lg:flex">
                  0
                </span>
              </Link>
              <div className="relative">
                <div
                  className="flex items-center justify-center gap-1 group flex items-center gap-2 cursor-pointer"
                >
                  <HeaderUserIcon className="max-w-5 stroke-[#444] group-hover:stroke-[#194a89]" />
                  <span className="text-[#444] group-hover:text-[#194a89] hidden lg:flex">my spineor</span>
                </div>
              </div>
            </div>
            */}
          </div>
          <div className="hidden md:flex justify-between items-center mb-4 overflow-visible">
            <div className="flex items-center text-sm overflow-visible">
              <span className="mr-5 text-base leading-[25px]">filters:</span>

              <FilterDropdown
                id="location"
                isOpen={openFilterMenu === "location"}
                onToggle={setOpenFilterMenu}
                buttonClassName="list-none flex items-center gap-2 px-4 text-base py-2 rounded-md border border-[#0f1941] bg-white cursor-pointer"
                panelClassName="w-[320px]"
                trigger={
                  <>
                    location
                    <span className="text-xs" aria-hidden="true">▼</span>
                  </>
                }
                panel={
                  <SearchableCombobox
                    label="Filter by location"
                    variant="compact"
                    value={filters.location}
                    onChange={(location) =>
                      setFilters((prev) => ({ ...prev, location, state: "" }))
                    }
                    options={locationComboboxOptions}
                    placeholder="Search city or province…"
                    allowCustom
                  />
                }
              />

              <FilterDropdown
                id="types"
                isOpen={openFilterMenu === "types"}
                onToggle={setOpenFilterMenu}
                buttonClassName="list-none flex items-center gap-2 p-2 text-base rounded-md border border-[#0f1941] bg-[#0f1941] text-white cursor-pointer"
                panelClassName="w-[260px]"
                trigger={
                  <>
                    <span className="bg-[#2175d9] min-w-5 h-5 text-xs px-2 py-[2px] rounded-full inline-flex items-center justify-center">
                      {(filters.types || []).length}
                    </span>
                    job types <span className="text-xs" aria-hidden="true">▼</span>
                  </>
                }
                panel={
                  <>
                    <SearchableCombobox
                      label="Job types"
                      variant="compact"
                      value={(filters.types || [])[0] || ""}
                      onChange={(type) =>
                        setFilters((prev) => ({
                          ...prev,
                          types: type ? [type] : [],
                        }))
                      }
                      options={typeComboboxOptions}
                      placeholder="Search job types…"
                      allowCustom={false}
                    />
                    <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                      {typeOptions.map((t) => {
                        const id = `job-type-${t.replace(/\s+/g, "-").toLowerCase()}`;
                        const checked = (filters.types || []).includes(t);
                        return (
                          <div key={t} className="flex items-center gap-2">
                            <input
                              id={id}
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleArrayValue("types", t)}
                              className="h-4 w-4"
                            />
                            <label htmlFor={id} className="text-sm text-slate-700 cursor-pointer">
                              {t}
                            </label>
                          </div>
                        );
                      })}
                    </div>
                    <button
                      type="button"
                      onClick={() => setFilters((prev) => ({ ...prev, types: [] }))}
                      className="mt-3 text-sm text-[#2175d9] underline"
                    >
                      Clear types
                    </button>
                  </>
                }
              />

              <FilterDropdown
                id="field"
                isOpen={openFilterMenu === "field"}
                onToggle={setOpenFilterMenu}
                buttonClassName="list-none flex items-center gap-2 px-4 text-base py-2 rounded-md border border-[#0f1941] bg-white cursor-pointer"
                panelClassName="w-[300px]"
                trigger={
                  <>
                    professional field
                    <span className="text-xs" aria-hidden="true">▼</span>
                  </>
                }
                panel={
                  <SearchableCombobox
                    label="Professional field"
                    variant="compact"
                    value={(filters.categories || [])[0] || ""}
                    onChange={(category) =>
                      setFilters((prev) => ({
                        ...prev,
                        categories: category ? [category] : [],
                      }))
                    }
                    options={categoryComboboxOptions}
                    placeholder="Search professional fields…"
                    allowCustom={false}
                  />
                }
              />

              <button
                type="button"
                onClick={clearAll}
                className="px-4 py-2 rounded-md border text-base border-[#0f1941]"
              >
                clear filters
              </button>
            </div>
            {/* SAVE ALERT */}
            <button className="bg-[#194a89] hover:bg-[#0f1941] text-white text-base px-4 rounded-md min-h-10 uppercase w-full md:w-auto">
              save this search & get alerts
            </button>
          </div>
        </div>
      </section>
      <div>
        <div className="max-w-7xl hidden md:flex mx-auto px-4 lg:px-5 pb-5 ">
           {/* SELECTED FILTERS */}
        <div className="flex items-center flex-wrap gap-2 text-sm">
          <span  className="mr-5 text-base leading-[25px]">selected filters:</span>
          {selectedChips.map((chip) => (
            <span
              key={chip}
              className="flex items-center gap-1 bg-[#eef1f6] text-[#0f1941] pl-2.5 pr-1 min-h-[25px] rounded-full"
            >
              {chip}
              <button
                type="button"
                onClick={() => removeChip(chip)}
                className="cursor-pointer w-5 h-5 text-center justify-center rounded-full flex items-center text-md hover:bg-[#2175d91a]"
                aria-label={`Remove filter ${chip}`}
              >
                <b>×</b>
              </button>
            </span>
          ))}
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



      {/* JOB GRID */}
      <section className="bg-[#f3f3f3] pt-2.5 pb-10 md:pb-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-5">
          {sortedJobs.length === 0 ? (
            <div className="py-10 md:py-16">
              <h2 className="text-[26px] tracking-[-1px] leading-[30px] text-[#0f1941] mb-4">
                no results found
              </h2>
              <p className="text-lg tracking-normal leading-[30px] text-[#5c6b80]">
                We did not find any jobs with these filters. Try changing keyword or location.
              </p>
            </div>
          ) : (
          <div className=" grid md:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-6">
            {sortedJobs.map((job) => (
              <Link
                key={job.id}
                to={`/job-details/${job.id}`}
                className="bg-[#fff] rounded-xl p-7.5 border-2 border-transparent hover:border-[#2175d9] transition min-h-[290px] flex flex-col"
              >
                <div className="flex justify-between items-start mb-5 gap-4">
                  <h3 className="text-[20px] tracking-normal leading-[30px] text-[#2175d9]">
                    {job.title}
                  </h3>
                  {/* Save icon hidden — auth backend not available
                  <span className="text-gray-400 text-[44px] leading-[30px] hover:text-[#e74536] cursor-pointer">
                    ♡
                  </span>
                  */}
                </div>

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

                  <div className="flex items-center gap-2 text-base">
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

                <div className="flex justify-between items-center text-sm text-gray-500 mt-auto">
                  <span className="text-lg tracking-normal leading-7 text-[#6c738d]">
                    {job.date}
                  </span>
                  <span className="cursor-pointer">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <path d="M12.713 16.713C12.9043 16.521 13 16.2833 13 16V12C13 11.7167 12.904 11.4793 12.712 11.288C12.52 11.0967 12.2827 11.0007 12 11C11.7173 10.9993 11.48 11.0953 11.288 11.288C11.096 11.4807 11 11.718 11 12V16C11 16.2833 11.096 16.521 11.288 16.713C11.48 16.905 11.7173 17.0007 12 17C12.2827 16.9993 12.5203 16.9043 12.713 16.713ZM12.713 8.712C12.9043 8.52067 13 8.28333 13 8C13 7.71667 12.904 7.47933 12.712 7.288C12.52 7.09667 12.2827 7.00067 12 7C11.7173 6.99933 11.48 7.09533 11.288 7.288C11.096 7.48067 11 7.718 11 8C11 8.282 11.096 8.51967 11.288 8.713C11.48 8.90633 11.7173 9.002 12 9C12.2827 8.998 12.5203 8.902 12.713 8.712ZM12 22C10.6167 22 9.31667 21.7373 8.1 21.212C6.88334 20.6867 5.825 19.9743 4.925 19.075C4.025 18.1757 3.31267 17.1173 2.788 15.9C2.26333 14.6827 2.00067 13.3827 2 12C1.99933 10.6173 2.262 9.31733 2.788 8.1C3.314 6.88267 4.02633 5.82433 4.925 4.925C5.82367 4.02567 6.882 3.31333 8.1 2.788C9.318 2.26267 10.618 2 12 2C13.382 2 14.682 2.26267 15.9 2.788C17.118 3.31333 18.1763 4.02567 19.075 4.925C19.9737 5.82433 20.6863 6.88267 21.213 8.1C21.7397 9.31733 22.002 10.6173 22 12C21.998 13.3827 21.7353 14.6827 21.212 15.9C20.6887 17.1173 19.9763 18.1757 19.075 19.075C18.1737 19.9743 17.1153 20.687 15.9 21.213C14.6847 21.739 13.3847 22.0013 12 22ZM12 20C14.2333 20 16.125 19.225 17.675 17.675C19.225 16.125 20 14.2333 20 12C20 9.76667 19.225 7.875 17.675 6.325C16.125 4.775 14.2333 4 12 4C9.76667 4 7.875 4.775 6.325 6.325C4.775 7.875 4 9.76667 4 12C4 14.2333 4.775 16.125 6.325 17.675C7.875 19.225 9.76667 20 12 20Z" fill="#6c738d"/>
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
          )}
        </div>
      </section>

      <section className="bg-yellow-400">
        <Similar_Jobs/>
      </section>

    </div>
  );
};

export default PermanentRoles;
