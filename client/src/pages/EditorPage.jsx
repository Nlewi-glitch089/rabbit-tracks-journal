// Editor. One form handles both creating and editing:
//   /entries/new       -> create a new entry (POST /api/entries)
//   /entries/:id/edit  -> edit an existing entry (PUT /api/entries/:id)

import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { getEntry, createEntry, updateEntry } from "../api.js";

const noErrors = { title: "", type: "", sources: "", invalidRows: [] };

function EditorPage() {
  const { id } = useParams(); // only on /entries/:id/edit
  const isEditing = id !== undefined;
  const heading = isEditing ? "Edit Research Entry" : "New Research Entry";
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [type, setType] = useState(""); // "question", "discovery", or "" until one is chosen
  const [notes, setNotes] = useState("");
  const [sourceRows, setSourceRows] = useState([]); // { key, title, url }
  const [isLoaded, setIsLoaded] = useState(!isEditing); // a new entry has nothing to load
  const [message, setMessage] = useState(isEditing ? "Loading entry…" : "");
  const [errors, setErrors] = useState(noErrors);
  const [isSaving, setIsSaving] = useState(false);

  // Each source row needs a key that stays the same while rows are added and removed,
  // so React removes the right row. The position in the list would change.
  const nextRowKey = useRef(0);
  function newRow(source) {
    nextRowKey.current += 1;
    // url can be null on older entries; inputs need text
    return { key: nextRowKey.current, title: source.title, url: source.url ?? "" };
  }

  useEffect(() => {
    document.title = `${heading} — Rabbit Tracks Journal`;
  }, [heading]);

  // Edit mode: load the entry, then show the form filled in
  useEffect(() => {
    if (!isEditing) {
      return;
    }

    getEntry(id)
      .then((entry) => {
        setTitle(entry.title);
        setType(entry.type);
        setNotes(entry.notes);
        setSourceRows(entry.sources.map(newRow));
        setMessage("");
        setIsLoaded(true);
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
  }, [id, isEditing]);

  function addSourceRow() {
    setSourceRows([...sourceRows, newRow({ title: "", url: "" })]);
  }

  function removeSourceRow(key) {
    setSourceRows(sourceRows.filter((row) => row.key !== key));
  }

  function changeSourceRow(key, field, value) {
    setSourceRows(sourceRows.map((row) => (row.key === key ? { ...row, [field]: value } : row)));
  }

  async function handleSubmit(event) {
    // Stop the browser's default form submission (which would reload the page)
    event.preventDefault();
    setMessage("");

    // The shape the API expects. Rows left completely empty are skipped.
    const entry = {
      title: title.trim(),
      type,
      notes,
      sources: sourceRows
        .map((row) => ({ title: row.title.trim(), url: row.url.trim() }))
        .filter((source) => source.title || source.url)
    };

    // The same rules as the Entry model, so most problems are caught before anything is sent
    const invalidRows = sourceRows.filter((row) => !row.title.trim() && row.url.trim()).map((row) => row.key);
    const newErrors = {
      title: entry.title ? "" : "Enter a title.",
      type: entry.type ? "" : "Choose Question or Discovery.",
      sources: invalidRows.length > 0 ? "Each source needs a title." : "",
      invalidRows
    };
    setErrors(newErrors);

    if (newErrors.title || newErrors.type || newErrors.sources) {
      console.warn("Entry not saved: the form has validation errors.");
      return;
    }

    setIsSaving(true); // disables Save, so it can't be sent twice

    try {
      if (isEditing) {
        await updateEntry(id, entry);
      } else {
        await createEntry(entry);
      }

      // A new entry goes to the Research Library (see USER_FLOWS.md).
      // An edited entry goes back to its Entry View, where editing started.
      navigate(isEditing ? `/entries/${id}` : "/library");
    } catch (error) {
      console.error("Save failed:", error);

      if (error.status === 400) {
        setMessage(`The entry couldn't be saved: ${error.message}`);
      } else if (error.status === 404) {
        setMessage("This entry no longer exists, so it couldn't be saved.");
      } else if (error.status === 413) {
        // express.json() refuses request bodies over 100kb
        setMessage("This entry is too large to save. Try shortening the notes.");
      } else {
        setMessage("The entry couldn't be saved. Check that the server is running and try again.");
      }

      setIsSaving(false);
    }
  }

  return (
    <>
      <h1>{heading}</h1>

      {/* Stays on the page (hidden when empty) so screen readers announce new messages */}
      <p className="form-message" role="alert" hidden={message === ""}>
        {message}
      </p>

      {/* noValidate: handleSubmit checks the fields and shows its own messages.
          In edit mode the form stays hidden until the entry has loaded. */}
      <form className="entry-form" noValidate onSubmit={handleSubmit} hidden={!isLoaded}>
        <div className="field">
          <label htmlFor="title">Title</label>
          <input
            type="text"
            id="title"
            name="title"
            required
            aria-describedby="title-error"
            aria-invalid={errors.title ? "true" : undefined}
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
          <p id="title-error" className="field-error" hidden={!errors.title}>{errors.title}</p>
        </div>

        <fieldset className="field">
          <legend>Type</legend>
          <div className="choice-group">
            <label>
              <input type="radio" name="type" value="question" required checked={type === "question"} onChange={() => setType("question")} /> Question
            </label>
            {/* JSX drops line breaks between tags, so the space between the two choices is written out */}
            {" "}
            <label>
              <input type="radio" name="type" value="discovery" checked={type === "discovery"} onChange={() => setType("discovery")} /> Discovery
            </label>
          </div>
          <p id="type-error" className="field-error" hidden={!errors.type}>{errors.type}</p>
        </fieldset>

        <div className="field">
          <label htmlFor="notes">Notes</label>
          <textarea id="notes" name="notes" rows="10" value={notes} onChange={(event) => setNotes(event.target.value)} />
        </div>

        <fieldset className="field">
          <legend>Sources</legend>
          <p className="hint">Each source needs a title. The URL is optional.</p>
          <div>
            {sourceRows.map((row) => (
              <div key={row.key} className="source-row">
                <label>
                  Source title{" "}
                  <input
                    type="text"
                    className="source-title"
                    aria-invalid={errors.invalidRows.includes(row.key) ? "true" : undefined}
                    value={row.title}
                    onChange={(event) => changeSourceRow(row.key, "title", event.target.value)}
                  />
                </label>
                <label>
                  URL{" "}
                  <input
                    type="url"
                    className="source-url"
                    value={row.url}
                    onChange={(event) => changeSourceRow(row.key, "url", event.target.value)}
                  />
                </label>
                <button type="button" className="button button-secondary remove-source" onClick={() => removeSourceRow(row.key)}>
                  Remove
                </button>
              </div>
            ))}
          </div>
          <p id="sources-error" className="field-error" hidden={!errors.sources}>{errors.sources}</p>
          <button type="button" className="button button-secondary" onClick={addSourceRow}>Add source</button>
        </fieldset>

        <div className="form-actions">
          <button type="submit" className="button" disabled={isSaving}>
            {isSaving ? "Saving…" : "Save"}
          </button>
          <Link className="button button-secondary" to={isEditing ? `/entries/${id}` : "/"}>Cancel</Link>
        </div>
      </form>
    </>
  );
}

export default EditorPage;
