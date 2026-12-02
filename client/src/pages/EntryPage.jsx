// Entry View (/entries/:id). Shows one entry, with Edit and Delete.

import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { getEntry, deleteEntry } from "../api.js";
import { typeLabels, formatDate } from "../entryHelpers.js";
import SourceItem from "../components/SourceItem.jsx";

function EntryPage() {
  const { id } = useParams(); // the :id part of the address
  const navigate = useNavigate();

  const [entry, setEntry] = useState(null); // null until the entry has loaded
  const [message, setMessage] = useState("Loading entry…");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    document.title = entry
      ? `${entry.title} — Rabbit Tracks Journal`
      : "Research Entry — Rabbit Tracks Journal";
  }, [entry]);

  useEffect(() => {
    getEntry(id)
      .then((loadedEntry) => {
        setEntry(loadedEntry);
        setMessage("");
      })
      .catch((error) => {
        console.error("Loading entry failed:", error);

        if (error.status === 404) {
          setMessage("This entry couldn't be found. It may have been deleted.");
        } else if (error.status === 400) {
          setMessage("This link doesn't point to a valid entry.");
        } else {
          setMessage("The entry couldn't be loaded. Check that the server is running and try again.");
        }
      });
  }, [id]);

  async function handleDelete() {
    const confirmed = window.confirm(`Delete "${entry.title}"? This can't be undone.`);

    if (!confirmed) {
      console.log("Delete canceled.");
      return;
    }

    setIsDeleting(true);

    try {
      await deleteEntry(id);
      navigate("/library");
    } catch (error) {
      console.error("Delete failed:", error);

      if (error.status === 404) {
        setMessage("This entry was already deleted.");
      } else {
        setMessage("The entry couldn't be deleted. Check that the server is running and try again.");
      }

      setIsDeleting(false);
    }
  }

  return (
    <>
      <h1>{entry ? entry.title : "Research Entry"}</h1>

      {/* Stays on the page (hidden when empty) so screen readers announce new messages */}
      <p className="form-message" role="status" hidden={message === ""}>
        {message}
      </p>

      {entry && (
        <div>
          <p className="entry-meta">
            <span className={`type-label type-${entry.type}`}>{typeLabels[entry.type]}</span>
            {/* JSX drops line breaks between tags, so the space before the dates is written out */}
            {" "}
            <span>{`Created ${formatDate(entry.createdAt)} · Updated ${formatDate(entry.updatedAt)}`}</span>
          </p>

          <section className="entry-section">
            <h2>Notes</h2>
            <div className="entry-notes">{entry.notes.trim() ? entry.notes : "No notes yet."}</div>
          </section>

          <section className="entry-section">
            <h2>Sources</h2>
            <ul className="source-list">
              {entry.sources.length === 0 ? (
                <li>No sources added.</li>
              ) : (
                entry.sources.map((source) => <SourceItem key={source._id} source={source} />)
              )}
            </ul>
          </section>

          <div className="form-actions">
            <Link className="button" to={`/entries/${entry._id}/edit`}>Edit Entry</Link>
            <button type="button" className="button button-danger" onClick={handleDelete} disabled={isDeleting}>
              {isDeleting ? "Deleting…" : "Delete Entry"}
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default EntryPage;
