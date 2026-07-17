import React, { useRef, useState } from "react";
import { DEFAULT_SEARCH_VALUES } from "../utils/filterJobs";
import JobSearchFormFields from "./JobSearchFormFields";

const JobSearchFilter = ({
  className,
  onSearch,
  onChange,
  autoSearch = false,
  defaultValues = DEFAULT_SEARCH_VALUES,
  jobCount = 0,
  showHeading = true,
  labelClassName,
  fieldsClassName,
  submitButtonClassName,
}) => {
  const [form, setForm] = useState(defaultValues);
  const formRef = useRef(defaultValues);

  const updateForm = (next) => {
    formRef.current = next;
    setForm(next);
  };

  const handleChange = (next) => {
    updateForm(next);
    if (autoSearch && onChange) onChange(next);
  };

  const handleSubmit = () => {
    if (onSearch) onSearch(formRef.current);
  };

  return (
    <div className={`relative z-20 overflow-visible py-5 ${className ? className : "bg-[#184a88bf]"}`}>
      <div className="max-w-7xl mx-auto px-4 lg:px-5">
        {showHeading && (
          <h1 className="text-white text-3xl md:text-5xl font-light mb-6">
            Partner for talent.
          </h1>
        )}
        <div className={`flex flex-col lg:flex-wrap lg:flex-row gap-3 lg:gap-5 items-end ${fieldsClassName || ""}`}>
          <JobSearchFormFields
            form={form}
            onChange={handleChange}
            onEnter={handleSubmit}
            labelClassName={labelClassName}
          />

          <button
            type="button"
            onClick={handleSubmit}
            className={
              submitButtonClassName ||
              "h-10 lg:h-14 px-10 bg-[#89bbe3] hover:bg-[#73aad7] w-full lg:w-auto text-white rounded-md font-medium shrink-0"
            }
          >
            Search {jobCount} Jobs
          </button>
        </div>
      </div>
    </div>
  );
};

export default JobSearchFilter;
