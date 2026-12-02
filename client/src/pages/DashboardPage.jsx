// Dashboard (/). Shows the most recently updated entries,
// or every matching entry while searching.

import { useEffect, useState } from "react";
import { Link } from "react-router";
import { useEntries } from "../useEntries.js";
import { matchesSearch } from "../entryHelpers.js";
import EntryListItem from "../components/EntryListItem.jsx";
import SearchBox from "../components/SearchBox.jsx";

const RECENT_COUNT = 5; // how many entries "Recently Updated Research" shows

function DashboardPage() {
  const { entries, status } = useEntries(); // most recently updated first
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    document.title = "Dashboard — Rabbit Tracks Journal";
  }, []);

  const isSearching = searchText.trim() !== "";

  const entriesToShow = isSearching
    ? entries.filter((entry) => matchesSearch(entry, searchText))
    : entries.slice(0, RECENT_COUNT);

  let message = "";
  if (status === "loading") {
    message = "Loading recent research…";
  } else if (status === "error") {
    message = "Recent research couldn't be loaded. Check that the server is running and try again.";
  } else if (entries.length === 0) {
    message = "No research entries yet.";
  } else if (entriesToShow.length === 0) {
    message = `No entries match "${searchText.trim()}".`;
  }

  return (
    <>
      <h1>Dashboard</h1>
      <p>Welcome back to Rabbit Tracks Journal.</p>

      <SearchBox
        value={searchText}
        onChange={setSearchText}
        placeholder="Search entries by title or notes"
        disabled={status === "error"}
      />

      <p className="dashboard-actions">
        <Link className="button" to="/entries/new">New Research Entry</Link>
      </p>

      <section className="dashboard-section">
        <div className="section-header">
          <h2>{isSearching ? "Search Results" : "Recently Updated Research"}</h2>
          <Link to="/library">View All</Link>
        </div>

        {/* Stays on the page (hidden when empty) so screen readers announce new messages */}
        <p className="form-message" role="status" hidden={message === ""}>
          {message}
        </p>

        <ul className="entry-list">
          {message === "" && entriesToShow.map((entry) => (
            <EntryListItem key={entry._id} entry={entry} showPreview={false} />
          ))}
        </ul>
      </section>
    </>
  );
}

export default DashboardPage;
