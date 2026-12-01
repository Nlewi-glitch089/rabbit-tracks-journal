// Shared code for pages that list entries (Dashboard and Research Library).
// Load this file after api.js and before the page script.

const typeLabels = {
  question: "Question",
  discovery: "Discovery"
};

// Formats a date from the API, e.g. "2026-11-30T15:32:02.825Z" -> "Nov 30, 2026"
function formatDate(value) {
  return new Date(value).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

// Builds one <li> for an entry. Text is set with textContent, never innerHTML,
// so anything a user typed is shown as plain text and can't run as code.
// showPreview: whether to include the start of the notes (the Dashboard leaves it out).
function createEntryItem(entry, showPreview = true) {
  const item = document.createElement("li");
  item.className = "entry-item";

  const link = document.createElement("a");
  link.className = "entry-title";
  link.href = `/entry.html?id=${entry._id}`;
  link.textContent = entry.title;

  const meta = document.createElement("p");
  meta.className = "entry-meta";

  const typeLabel = document.createElement("span");
  typeLabel.className = `type-label type-${entry.type}`;
  typeLabel.textContent = typeLabels[entry.type];

  meta.append(typeLabel, ` Updated ${formatDate(entry.updatedAt)}`);
  item.append(link, meta);

  // Short preview: the start of the notes, if there are any
  if (showPreview && entry.notes.trim()) {
    const preview = document.createElement("p");
    preview.className = "entry-preview";
    preview.textContent = entry.notes.length > 160 ? `${entry.notes.slice(0, 160).trim()}…` : entry.notes;
    item.append(preview);
  }

  return item;
}

// ---------- Search ----------

// True if the search text appears in the entry's title or notes.
// Both sides are lowercased, so "FLAMINGO" matches "flamingo".
// An empty search matches every entry.
function matchesSearch(entry, searchText) {
  const query = searchText.trim().toLowerCase();

  if (!query) {
    return true;
  }

  return entry.title.toLowerCase().includes(query) || entry.notes.toLowerCase().includes(query);
}

// Connects a search box and its Clear button.
// onSearch(text) is called every time the text changes, including when it's cleared.
function setUpSearch(searchInput, clearButton, onSearch) {
  searchInput.addEventListener("input", () => {
    clearButton.hidden = searchInput.value === "";
    onSearch(searchInput.value);
  });

  clearButton.addEventListener("click", () => {
    searchInput.value = "";
    clearButton.hidden = true;
    onSearch("");
    searchInput.focus();
  });
}
