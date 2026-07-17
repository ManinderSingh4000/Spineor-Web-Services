import React, { useRef, useState } from "react";
import { DEFAULT_SEARCH_VALUES } from "../../utils/filterJobs";
import JobSearchFormFields from "../../components/JobSearchFormFields";

const Job_Search_Bar = ({
  onSearch,
  onChange,
  autoSearch = false,
  defaultValues,
  initialValues,
  jobCount = 0,
  showBreadcrumb = false,
}) => {
  const startingValues = defaultValues ?? initialValues ?? DEFAULT_SEARCH_VALUES;
  const [form, setForm] = useState(startingValues);
  const formRef = useRef(startingValues);

  const updateForm = (next) => {
    formRef.current = next;
    setForm(next);
  };

  const applySearch = (next) => {
    if (autoSearch && onChange) onChange(next);
    else if (autoSearch && onSearch) onSearch(next);
  };

  const handleChange = (next) => {
    updateForm(next);
    applySearch(next);
  };

  const handleSubmit = () => {
    if (onSearch) onSearch(formRef.current);
  };

  return (
    <section className="relative z-10 overflow-visible bg-[#194a89] text-white py-10">
      <div className="max-w-7xl mx-auto px-4 lg:px-5">
        {showBreadcrumb && (
          <p className="text-sm text-white/70 mb-6 mt-[-30px]">
            home <span className="mx-1">›</span> jobs
          </p>
        )}

        <div className="flex flex-col lg:flex-row gap-2 lg:gap-4 items-end">
          <JobSearchFormFields
            form={form}
            onChange={handleChange}
            onEnter={handleSubmit}
            labels={{
              keyword: "search for",
              country: "country",
              location: "where?",
              keywordPlaceholder: "Search job title, category, or keyword…",
              locationPlaceholder: "Search city, province, or location…",
            }}
          />

          <button
            type="button"
            onClick={handleSubmit}
            className="h-10 lg:h-14 px-10 bg-[#89bbe3] hover:bg-[#73aad7] w-full lg:w-auto text-white rounded-md font-medium shrink-0"
          >
            Search {jobCount} Jobs
          </button>
        </div>
      </div>
    </section>
  );
};

export default Job_Search_Bar;
