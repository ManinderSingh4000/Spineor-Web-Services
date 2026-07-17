import jobs from "../data/jobs";
import SearchableCombobox from "./SearchableCombobox";
import {
  buildCountryComboboxOptions,
  buildKeywordComboboxOptions,
  buildLocationComboboxOptions,
} from "../utils/jobLocations";

const keywordOptions = buildKeywordComboboxOptions(jobs);
const locationOptions = buildLocationComboboxOptions(jobs);
const countryOptions = buildCountryComboboxOptions();

const Filters = ({ filters, onChange, onPatch, jobs: jobCount }) => {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl p-6 shadow-md sticky top-8 z-20 space-y-5 border border-slate-100 dark:border-slate-800">
      <h4 className="font-medium text-xl pb-4 border-b border-slate-200 dark:border-slate-700 mb-1 text-slate-900 dark:text-slate-100">
        {jobCount} jobs found for you.
      </h4>

      <SearchableCombobox
        label="Job type"
        value={filters.keyword || ""}
        onChange={(keyword) => onChange("keyword", keyword)}
        options={keywordOptions}
        placeholder="Search roles or categories…"
        allowCustom
      />

      <SearchableCombobox
        label="Country"
        value={filters.country || "Canada"}
        onChange={(country) => onChange("country", country)}
        options={countryOptions}
        placeholder="Select country"
        allowCustom={false}
        clearable={false}
      />

      <SearchableCombobox
        label="Location"
        value={filters.location || ""}
        onChange={(location) => onPatch?.({ location, state: "" })}
        options={locationOptions}
        placeholder="Search city or province…"
        allowCustom
      />
    </div>
  );
};

export default Filters;
