import React, { useMemo } from "react";
import jobs from "../data/jobs";
import SearchableCombobox from "./SearchableCombobox";
import {
  buildCountryComboboxOptions,
  buildKeywordComboboxOptions,
  buildLocationComboboxOptions,
} from "../utils/jobLocations";

const JobSearchFormFields = ({
  form,
  onChange,
  onEnter,
  labelClassName = "text-white text-sm mb-2 font-medium tracking-wide",
  labels = {
    keyword: "Search for",
    country: "Country",
    location: "Where?",
    keywordPlaceholder: "Search job title, category, or keyword…",
    locationPlaceholder: "Search city, province, or location…",
  },
}) => {
  const keywordOptions = useMemo(() => buildKeywordComboboxOptions(jobs), []);
  const locationOptions = useMemo(() => buildLocationComboboxOptions(jobs), []);
  const countryOptions = useMemo(() => buildCountryComboboxOptions(), []);

  const patch = (updates) => onChange({ ...form, ...updates });

  return (
    <>
      <div className="flex flex-col w-full lg:flex-1">
        <SearchableCombobox
          label={labels.keyword}
          labelClassName={labelClassName}
          variant="hero"
          value={form.keyword || ""}
          onChange={(keyword) => patch({ keyword })}
          options={keywordOptions}
          placeholder={labels.keywordPlaceholder}
          allowCustom
          onEnter={onEnter}
        />
      </div>

      <div className="flex flex-col w-full lg:flex-1">
        <SearchableCombobox
          label={labels.country}
          labelClassName={labelClassName}
          variant="hero"
          value={form.country || "Canada"}
          onChange={(country) => patch({ country })}
          options={countryOptions}
          placeholder="Select country"
          allowCustom={false}
          clearable={false}
        />
      </div>

      <div className="flex flex-col w-full lg:flex-1">
        <SearchableCombobox
          label={labels.location}
          labelClassName={labelClassName}
          variant="hero"
          value={form.location || ""}
          onChange={(location) => patch({ location, state: "" })}
          options={locationOptions}
          placeholder={labels.locationPlaceholder}
          allowCustom
          onEnter={onEnter}
        />
      </div>
    </>
  );
};

export default JobSearchFormFields;
