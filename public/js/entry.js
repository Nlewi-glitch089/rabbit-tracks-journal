// Entry View page script.
// entry.html?id=<entry id> loads one entry and shows it,
// with Edit (opens the editor) and Delete (removes it from the database).
// Uses getEntry and deleteEntry from api.js, and createSourceItem from source-item.js.

const entryId = new URLSearchParams(window.location.search).get("id");

const entryTitle = document.getElementById("entry-title");
const entryMessage = document.getElementById("entry-message");
const entryDetails = document.getElementById("entry-details");
const deleteButton = document.getElementById("delete-button");

const typeLabels = {
  question: "Question",
  discovery: "Discovery"
};

function showEntryMessage(text) {
  entryMessage.textContent = text;
  entryMessage.hidden = false;
}

// Formats a date from the API, e.g. "2026-11-30T15:32:02.825Z" -> "Nov 30, 2026"
function formatDate(value) {
  return new Date(value).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

function showEntry(entry) {
  entryTitle.textContent = entry.title;
  document.title = `${entry.title} — Rabbit Tracks Journal`;

  const typeLabel = document.getElementById("entry-type");
  typeLabel.textContent = typeLabels[entry.type];
  typeLabel.classList.add(`type-${entry.type}`);

  document.getElementById("entry-dates").textContent =
    `Created ${formatDate(entry.createdAt)} · Updated ${formatDate(entry.updatedAt)}`;

  const notes = document.getElementById("entry-notes");
  notes.textContent = entry.notes.trim() ? entry.notes : "No notes yet.";

  const sourceList = document.getElementById("entry-sources");
  if (entry.sources.length === 0) {
    const item = document.createElement("li");
    item.textContent = "No sources added.";
    sourceList.append(item);
  } else {
    entry.sources.forEach((source) => sourceList.append(createSourceItem(source)));
  }

  document.getElementById("edit-link").href = `/editor.html?id=${entry._id}`;

  entryMessage.hidden = true;
  entryDetails.hidden = false;
}

async function loadEntry() {
  if (!entryId) {
    showEntryMessage("No entry was selected. Open an entry from the Research Library.");
    return;
  }

  showEntryMessage("Loading entry…");

  try {
    const entry = await getEntry(entryId);
    showEntry(entry);
  } catch (error) {
    console.error("Loading entry failed:", error);

    if (error.status === 404) {
      showEntryMessage("This entry couldn't be found. It may have been deleted.");
    } else if (error.status === 400) {
      showEntryMessage("This link doesn't point to a valid entry.");
    } else {
      showEntryMessage("The entry couldn't be loaded. Check that the server is running and try again.");
    }
  }
}

// ---------- Delete ----------

deleteButton.addEventListener("click", async () => {
  // Ask before permanently deleting (see USER_FLOWS.md, Deleting Research)
  const confirmed = window.confirm(`Delete "${entryTitle.textContent}"? This can't be undone.`);

  if (!confirmed) {
    console.log("Delete canceled.");
    return;
  }

  deleteButton.disabled = true;
  deleteButton.textContent = "Deleting…";

  try {
    await deleteEntry(entryId);
    window.location.href = "/library.html";
  } catch (error) {
    console.error("Delete failed:", error);

    if (error.status === 404) {
      showEntryMessage("This entry was already deleted.");
    } else {
      showEntryMessage("The entry couldn't be deleted. Check that the server is running and try again.");
    }

    deleteButton.disabled = false;
    deleteButton.textContent = "Delete Entry";
  }
});

loadEntry();
