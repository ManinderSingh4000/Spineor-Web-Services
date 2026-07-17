import { matchesCountryFilter } from "./jobLocations";

export const DEFAULT_SEARCH_VALUES = {
  keyword: "",
  location: "",
  country: "Canada",
  state: "",
};

export function filterJobsBySearch(
  jobs,
  {
    keyword = "",
    location = "",
    country = "Canada",
    state = "",
    types = [],
    categories = [],
  } = {},
) {
  const kw = (keyword || "").trim().toLowerCase();
  const loc = (location || "").trim().toLowerCase();
  const stateQuery = (state || "").trim().toLowerCase();
  const selectedTypes = new Set((types || []).map((t) => (t || "").toLowerCase()));
  const selectedCategories = new Set(
    (categories || []).map((c) => (c || "").toLowerCase()),
  );

  return jobs.filter((job) => {
    const haystack = `${job.title || ""} ${job.summary || ""} ${job.description || ""}`.toLowerCase();
    const jobLocation = (job.location || "").toLowerCase();
    const jobType = (job.type || "").toLowerCase();
    const jobCategory = (job.category || "").toLowerCase();

    const matchesKeyword = kw === "" || haystack.includes(kw);
    const matchesLocation = loc === "" || jobLocation.includes(loc);
    const matchesState = stateQuery === "" || jobLocation.includes(stateQuery);
    const matchesCountry = matchesCountryFilter(job.location, country);
    const matchesType =
      selectedTypes.size === 0 ? true : selectedTypes.has((jobType || "").trim());
    const matchesCategory =
      selectedCategories.size === 0
        ? true
        : selectedCategories.has((jobCategory || "").trim());

    return matchesKeyword && matchesLocation && matchesState && matchesCountry && matchesType && matchesCategory;
  });
}

export function buildJobsSearchParams({
  keyword = "",
  location = "",
  country = "Canada",
} = {}) {
  const params = new URLSearchParams();
  if ((keyword || "").trim()) params.set("keyword", keyword.trim());
  if ((location || "").trim()) params.set("location", location.trim());
  if (country && country !== DEFAULT_SEARCH_VALUES.country) params.set("country", country);
  return params;
}

export function parseJobsSearchParams(searchParams) {
  return {
    keyword: searchParams.get("keyword") || "",
    location: searchParams.get("location") || "",
    country: searchParams.get("country") || DEFAULT_SEARCH_VALUES.country,
  };
}
