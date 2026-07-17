const STORAGE_KEY = "sp_navigation_logs_v1";
const MAX_ENTRIES = 200;
function safeParse(json, fallback) {
  try {
    return JSON.parse(json);
  } catch {
    return fallback;
  }
}
/**
 * Client-side navigation logger.
 * Stores recent events in `localStorage` and also prints to the console.
 */
export function logNavigation(eventName, to) {
  const entry = {
    ts: new Date().toISOString(),
    eventName,
    to: to ?? null,
    userAgent:
      typeof navigator !== "undefined" ? navigator.userAgent : undefined,
  };
  // Console for dev
  if (typeof console !== "undefined" && console.log) {
    console.log("[nav]", eventName, to ?? "");
  }
  // localStorage for later inspection
  if (typeof window !== "undefined" && window.localStorage) {
    const prev = safeParse(window.localStorage.getItem(STORAGE_KEY), []);
    const next = Array.isArray(prev) ? [...prev, entry] : [entry];
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(next.slice(-MAX_ENTRIES)),
    );
  }
}
export function readNavigationLogs() {
  if (typeof window === "undefined" || !window.localStorage) return [];
  const prev = safeParse(window.localStorage.getItem(STORAGE_KEY), []);
  return Array.isArray(prev) ? prev : [];
}
