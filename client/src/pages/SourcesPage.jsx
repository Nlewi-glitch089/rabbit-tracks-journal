// Sources (/sources). Lists the sources from every entry in one list, each with a link
// back to the entry it belongs to. Sources are stored inside entries, so this loads all entries.

import { useEffect } from "react";
import { Link } from "react-router";
import { useEntries } from "../useEntries.js";
import SourceItem from "../components/SourceItem.jsx";

function SourcesPage() {
  const { entries, status } = useEntries(); // most recently updated first

  useEffect(() => {
    document.title = "Sources — Rabbit Tracks Journal";
  }, []);

  // Going through the entries in order, and through each entry's sources in its saved order,
  // keeps both orders. Each source is kept with its entry for the "From:" link.
  const sources = entries.flatMap((entry) => entry.sources.map((source) => ({ source, entry })));

  let message = "";
  if (status === "loading") {
    message = "Loading sources…";
  } else if (status === "error") {
    message = "Sources couldn't be loaded. Check that the server is running and try again.";
  } else if (sources.length === 0) {
    message = "No sources yet. Sources you add to your research entries will appear here.";
  }

  return (
    <>
      <h1>Sources</h1>
      <p>Every source from your research entries.</p>

      {/* Stays on the page (hidden when empty) so screen readers announce new messages */}
      <p className="form-message" role="status" hidden={message === ""}>
        {message}
      </p>

      <ul className="entry-list all-sources">
        {sources.map(({ source, entry }) => (
          // entry-item: the same divider lines as the Research Library
          <SourceItem key={source._id} source={source} className="entry-item">
            <p className="source-from">
              From: <Link to={`/entries/${entry._id}`}>{entry.title}</Link>
            </p>
          </SourceItem>
        ))}
      </ul>
    </>
  );
}

export default SourcesPage;
