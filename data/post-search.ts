export function normalizeSearch(value: string) {
  return value.toLowerCase()
    .replace(/[يى]/g, "ی").replace(/ك/g, "ک")
    .replace(/[۰-۹٠-٩]/g, digit => String(digit.charCodeAt(0) & 15))
    .replace(/[\s\u200c\u064b-\u065f]/g, "");
}

export function searchTerms(query: string) {
  return query.split(/[\s#,،;؛]+/).map(normalizeSearch).filter(Boolean);
}
