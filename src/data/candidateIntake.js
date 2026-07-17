/** Industries for searchable select */
export const INDUSTRIES = [
  "IT & Software",
  "Banking & Financial Services",
  "Healthcare & Life Sciences",
  "Manufacturing",
  "Retail & E-commerce",
  "Consulting",
  "Education & EdTech",
  "Telecommunications",
  "Media & Entertainment",
  "Automotive",
  "Real Estate",
  "Hospitality & Travel",
  "Energy & Utilities",
  "Pharmaceuticals",
  "FMCG",
  "Logistics & Supply Chain",
  "Legal & Compliance",
  "HR & Staffing",
  "Aerospace & Defence",
  "Agriculture",
  "Non-profit",
  "Other",
].sort((a, b) => a.localeCompare(b));

/** Province / territory → cities (Canada) */
export const STATE_CITY_MAP = {
  Ontario: ["Toronto", "Ottawa", "Mississauga", "Brampton", "Hamilton", "London", "Kitchener", "Windsor"],
  "British Columbia": ["Vancouver", "Victoria", "Surrey", "Burnaby", "Richmond", "Kelowna"],
  Alberta: ["Calgary", "Edmonton", "Red Deer", "Lethbridge"],
  Quebec: ["Montreal", "Quebec City", "Laval", "Gatineau", "Sherbrooke"],
  Manitoba: ["Winnipeg", "Brandon"],
  Saskatchewan: ["Saskatoon", "Regina"],
  "Nova Scotia": ["Halifax", "Dartmouth"],
  "New Brunswick": ["Moncton", "Saint John", "Fredericton"],
  "Newfoundland and Labrador": ["St. John's"],
  "Prince Edward Island": ["Charlottetown"],
};

export const STATE_OPTIONS = Object.keys(STATE_CITY_MAP).sort((a, b) =>
  a.localeCompare(b),
);

export const STORAGE_KEY = "candidate_intake_draft_v1";
