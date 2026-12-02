// Helper functions for showing entries, shared by the screens that need them.

export const typeLabels = {
  question: "Question",
  discovery: "Discovery"
};

// "2026-11-30T15:32:02.825Z" -> "Nov 30, 2026"
export function formatDate(value) {
  return new Date(value).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

// True if the search text is in the entry's title or notes (ignoring capitals).
// An empty search matches every entry.
export function matchesSearch(entry, searchText) {
  const query = searchText.trim().toLowerCase();

  if (!query) {
    return true;
  }

  return entry.title.toLowerCase().includes(query) || entry.notes.toLowerCase().includes(query);
}
