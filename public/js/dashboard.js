// Dashboard page script.
// Shows the most recently updated entries. While the user is searching,
// the same section shows every matching entry instead.
// Uses getEntries from api.js, and createEntryItem, matchesSearch, and setUpSearch from entry-list.js.

const RECENT_COUNT = 5; // how many entries "Recently Updated Research" shows

const listHeading = document.getElementById("dashboard-list-heading");
const dashboardMessage = document.getElementById("dashboard-message");
const dashboardList = document.getElementById("dashboard-list");
const searchInput = document.getElementById("search-input");
const clearSearchButton = document.getElementById("clear-search");

// All entries, loaded once from the API (already sorted most recently updated first)
let allEntries = [];

function showDashboardMessage(text) {
  dashboardMessage.textContent = text;
  dashboardMessage.hidden = false;
}

function showEntries(searchText) {
  dashboardList.replaceChildren(); // remove the previously shown entries
  const isSearching = searchText.trim() !== "";

  listHeading.textContent = isSearching ? "Search Results" : "Recently Updated Research";

  if (allEntries.length === 0) {
    showDashboardMessage("No research entries yet.");
    return;
  }

  // Not searching: the newest few. Searching: every match.
  const entriesToShow = isSearching
    ? allEntries.filter((entry) => matchesSearch(entry, searchText))
    : allEntries.slice(0, RECENT_COUNT);

  if (entriesToShow.length === 0) {
    showDashboardMessage(`No entries match "${searchText.trim()}".`);
    return;
  }

  dashboardMessage.hidden = true;
  // false = no notes preview on the Dashboard (title, type, and date only)
  entriesToShow.forEach((entry) => dashboardList.append(createEntryItem(entry, false)));
}

async function loadEntries() {
  showDashboardMessage("Loading recent research…");

  try {
    allEntries = await getEntries();
    console.log(`Dashboard: loaded ${allEntries.length} entries`);
    showEntries(searchInput.value);
  } catch (error) {
    console.error("Loading entries failed:", error);
    showDashboardMessage("Recent research couldn't be loaded. Check that the server is running and try again.");
    searchInput.disabled = true; // nothing to search
  }
}

setUpSearch(searchInput, clearSearchButton, (searchText) => {
  showEntries(searchText);
  console.log(`Dashboard search "${searchText}": ${dashboardList.children.length} shown`);
});

loadEntries();
