// Research Library (/library), Questions (/library?type=question),
// and Discoveries (/library?type=discovery).

import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import { useEntries } from "../useEntries.js";
import { matchesSearch } from "../entryHelpers.js";
import EntryListItem from "../components/EntryListItem.jsx";
import SearchBox from "../components/SearchBox.jsx";

const headings = {
  question: "Questions",
  discovery: "Discoveries"
};

// Used in messages, e.g. "No questions yet."
const entryWords = {
  question: "questions",
  discovery: "discoveries"
};

function LibraryPage() {
  const [searchParams] = useSearchParams();
  const requestedType = searchParams.get("type");

  // Only "question" and "discovery" filter the list; anything else shows the full library.
  // The names are checked directly because headings[requestedType] would also find
  // built-in names like "toString".
  const type = requestedType === "question" || requestedType === "discovery" ? requestedType : null;
  const heading = type ? headings[type] : "Research Library";
  const entryWord = type ? entryWords[type] : "entries";

  const { entries, status } = useEntries();
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    document.title = `${heading} — Rabbit Tracks Journal`;
  }, [heading]);

  const entriesOfType = type ? entries.filter((entry) => entry.type === type) : entries;
  const matchingEntries = entriesOfType.filter((entry) => matchesSearch(entry, searchText));

  let message = "";
  if (status === "loading") {
    message = "Loading entries…";
  } else if (status === "error") {
    message = "Entries couldn't be loaded. Check that the server is running and try again.";
  } else if (entriesOfType.length === 0) {
    message = type ? `No ${entryWord} yet.` : "No research entries yet.";
  } else if (matchingEntries.length === 0) {
    message = `No ${entryWord} match "${searchText.trim()}".`;
  }

  return (
    <>
      <h1>{heading}</h1>

      <SearchBox
        value={searchText}
        onChange={setSearchText}
        placeholder={`Search ${entryWord} by title or notes`}
        disabled={status === "error"}
      />

      {/* Stays on the page (hidden when empty) so screen readers announce new messages */}
      <p className="form-message" role="status" hidden={message === ""}>
        {message}
      </p>

      <ul className="entry-list">
        {message === "" && matchingEntries.map((entry) => (
          <EntryListItem key={entry._id} entry={entry} />
        ))}
      </ul>
    </>
  );
}

export default LibraryPage;
