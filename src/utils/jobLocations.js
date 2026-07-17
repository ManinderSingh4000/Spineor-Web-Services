export const JOB_COUNTRIES = ["Canada"];

export function getJobStates(jobs = []) {
  const states = new Set();
  jobs.forEach((job) => {
    const loc = (job.location || "").trim();
    if (!loc) return;
    const parts = loc.split(",").map((s) => s.trim());
    if (parts.length > 1) {
      states.add(parts[parts.length - 1]);
    } else {
      states.add(loc);
    }
  });
  return Array.from(states).sort((a, b) => a.localeCompare(b));
}

export function getJobCities(jobs = []) {
  const cities = new Set();
  jobs.forEach((job) => {
    const loc = (job.location || "").trim();
    if (!loc) return;
    const parts = loc.split(",").map((s) => s.trim());
    cities.add(parts[0]);
  });
  return Array.from(cities).sort((a, b) => a.localeCompare(b));
}

export function getJobLocationOptions(jobs = []) {
  const map = new Map();
  jobs.forEach((job) => {
    const loc = (job.location || "").trim();
    if (loc) map.set(loc.toLowerCase(), loc);
  });
  return Array.from(map.values()).sort((a, b) => a.localeCompare(b));
}

export function getJobCategories(jobs = []) {
  const map = new Map();
  jobs.forEach((job) => {
    const c = (job.category || "").trim();
    if (c) map.set(c.toLowerCase(), c);
  });
  return Array.from(map.values()).sort((a, b) => a.localeCompare(b));
}

export function getJobTitleSuggestions(jobs = [], limit = 20) {
  const seen = new Set();
  const titles = [];
  jobs.forEach((job) => {
    const t = (job.title || "").trim();
    if (!t || seen.has(t.toLowerCase())) return;
    seen.add(t.toLowerCase());
    titles.push(t);
  });
  return titles.slice(0, limit);
}

export function getJobKeywordOptions(jobs = []) {
  return {
    categories: getJobCategories(jobs),
    titles: getJobTitleSuggestions(jobs, 25),
  };
}

export function getJobLocationFilterOptions(jobs = []) {
  return {
    provinces: getJobStates(jobs),
    cities: getJobCities(jobs),
    locations: getJobLocationOptions(jobs),
  };
}

export function isPresetOption(value, options = []) {
  const v = (value || "").trim().toLowerCase();
  return options.some((opt) => (opt || "").trim().toLowerCase() === v);
}

export function buildKeywordComboboxOptions(jobs = []) {
  const { categories, titles } = getJobKeywordOptions(jobs);
  return [
    { value: "", label: "All job types" },
    ...categories.map((cat) => ({ value: cat, label: cat, group: "Categories" })),
    ...titles.map((title) => ({ value: title, label: title, group: "Popular roles" })),
  ];
}

export function buildLocationComboboxOptions(jobs = []) {
  const { provinces, cities, locations } = getJobLocationFilterOptions(jobs);
  return [
    { value: "", label: "All locations" },
    ...provinces.map((p) => ({ value: p, label: p, group: "Provinces" })),
    ...cities.map((c) => ({ value: c, label: c, group: "Cities" })),
    ...locations.map((l) => ({ value: l, label: l, group: "Full locations" })),
  ];
}

export function buildCountryComboboxOptions() {
  return JOB_COUNTRIES.map((country) => ({ value: country, label: country }));
}

export function matchesCountryFilter(jobLocation, country) {
  const selected = (country || "").trim();
  if (!selected || selected.toLowerCase() === "all") return true;
  if (selected.toLowerCase() === "canada") return true;
  return (jobLocation || "").toLowerCase().includes(selected.toLowerCase());
}
