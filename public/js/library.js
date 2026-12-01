// Library page script.
// Research Library, Questions, and Discoveries all use library.html.
// The ?type= value in the URL decides which one is being shown.
// Uses getEntries from api.js, and createEntryItem, matchesSearch, and setUpSearch from entry-list.js.

// Read the query string, e.g. "?type=question" -> "question"
const params = new URLSearchParams(window.location.search);
const requestedType = params.get("type");

// "question" or "discovery"; anything else (or no type) becomes null, the full library.
// Checking the two names directly matters: a lookup like headings[type] would also find
// names every object has built in, so ?type=toString would show "function toString()…".
const type = requestedType === "question" || requestedType === "discovery" ? requestedType : null;

const headings = {
  question: "Questions",
  discovery: "Discoveries"
};

// No type (or an unknown one) means the full Research Library
const heading = headings[type] || "Research Library";

document.querySelector("h1").textContent = heading;
document.title = `${heading} — Rabbit Tracks Journal`;

// ---------- Entry list ----------

const libraryMessage = document.getElementById("library-message");
const entryList = document.getElementById("entry-list");
const searchInput = document.getElementById("search-input");
const clearSearchButton = document.getElementById("clear-search");

// Words used in messages, e.g. "No questions yet." / "No questions match ..."
const entryWords = {
  question: "questions",
  discovery: "discoveries"
};
const entryWord = entryWords[type] || "entries";

// Entries of this page's type, loaded once from the API.
// Searching filters this list in the browser; it doesn't call the API again.
let typeEntries = [];

function showLibraryMessage(text) {
  libraryMessage.textContent = text;
  libraryMessage.hidden = false;
}

// Shows the entries that match the current search text
function showEntries(searchText) {
  entryList.replaceChildren(); // remove the previously shown entries

  if (typeEntries.length === 0) {
    showLibraryMessage(type in entryWords ? `No ${entryWord} yet.` : "No research entries yet.");
    return;
  }

  const matches = typeEntries.filter((entry) => matchesSearch(entry, searchText));

  if (matches.length === 0) {
    showLibraryMessage(`No ${entryWord} match "${searchText.trim()}".`);
    return;
  }

  libraryMessage.hidden = true;
  matches.forEach((entry) => entryList.append(createEntryItem(entry)));
}

async function loadEntries() {
  showLibraryMessage("Loading entries…");

  try {
    const entries = await getEntries();

    // Questions and Discoveries show only their type. The API already sorts
    // entries by most recently updated, so the order is kept.
    typeEntries = headings[type]
      ? entries.filter((entry) => entry.type === type)
      : entries;

    console.log(`Library: loaded ${typeEntries.length} of ${entries.length} entries`);
    showEntries(searchInput.value);
  } catch (error) {
    console.error("Loading entries failed:", error);
    showLibraryMessage("Entries couldn't be loaded. Check that the server is running and try again.");
    searchInput.disabled = true; // nothing to search
  }
}

searchInput.placeholder = `Search ${entryWord} by title or notes`;

setUpSearch(searchInput, clearSearchButton, (searchText) => {
  showEntries(searchText);
  console.log(`Library search "${searchText}": ${entryList.children.length} shown`);
});

loadEntries();
