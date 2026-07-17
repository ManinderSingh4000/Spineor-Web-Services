export const JOB_SORT_OPTIONS = [
  { value: "date-desc", label: "Date (newest)" },
  { value: "date-asc", label: "Date (oldest)" },
  { value: "title-asc", label: "Title (A–Z)" },
  { value: "title-desc", label: "Title (Z–A)" },
];

export function parseJobDate(dateStr = "") {
  const cleaned = String(dateStr)
    .replace(/(\d+)(st|nd|rd|th)/gi, "$1")
    .trim();
  const parsed = Date.parse(cleaned);
  return Number.isNaN(parsed) ? 0 : parsed;
}

export function sortJobs(jobs = [], sortBy = "date-desc") {
  const list = [...jobs];

  list.sort((a, b) => {
    switch (sortBy) {
      case "date-asc":
        return parseJobDate(a.date) - parseJobDate(b.date);
      case "title-asc":
        return (a.title || "").localeCompare(b.title || "", undefined, { sensitivity: "base" });
      case "title-desc":
        return (b.title || "").localeCompare(a.title || "", undefined, { sensitivity: "base" });
      case "date-desc":
      default:
        return parseJobDate(b.date) - parseJobDate(a.date);
    }
  });

  return list;
}
