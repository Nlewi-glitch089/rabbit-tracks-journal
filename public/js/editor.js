// Editor page script.
// One form handles both creating and editing:
//   editor.html          -> create a new entry (POST /api/entries)
//   editor.html?id=<id>  -> edit an existing entry (PUT /api/entries/:id)
// Uses getEntry, createEntry, and updateEntry from api.js.

const form = document.getElementById("entry-form");
const titleInput = document.getElementById("title");
const notesInput = document.getElementById("notes");
const formMessage = document.getElementById("form-message");
const saveButton = document.getElementById("save-button");
const cancelLink = document.getElementById("cancel-link");
const sourceList = document.getElementById("source-list");
const sourceRowTemplate = document.getElementById("source-row-template");

// If the URL has ?id=..., we're editing that entry
const entryId = new URLSearchParams(window.location.search).get("id");

// ---------- Messages ----------

function showFormMessage(text) {
  formMessage.textContent = text;
  formMessage.hidden = false;
}

function showFieldError(fieldName, text) {
  const errorElement = document.getElementById(`${fieldName}-error`);
  errorElement.textContent = text;
  errorElement.hidden = false;
}

function clearMessages() {
  formMessage.hidden = true;
  document.querySelectorAll(".field-error").forEach((element) => {
    element.hidden = true;
  });
  document.querySelectorAll("[aria-invalid]").forEach((element) => {
    element.removeAttribute("aria-invalid");
  });
}

// ---------- Sources ----------

// Adds one source row (title + URL inputs) to the form
function addSourceRow(source = { title: "", url: "" }) {
  // Copy the <template> from editor.html
  const row = sourceRowTemplate.content.firstElementChild.cloneNode(true);
  row.querySelector(".source-title").value = source.title;
  row.querySelector(".source-url").value = source.url;
  row.querySelector(".remove-source").addEventListener("click", () => row.remove());
  sourceList.appendChild(row);
}

document.getElementById("add-source").addEventListener("click", () => addSourceRow());

// ---------- Reading and checking the form ----------

// Collects the form values into the shape the API expects
function readForm() {
  const checkedType = form.querySelector('input[name="type"]:checked');

  const sources = [];
  sourceList.querySelectorAll(".source-row").forEach((row) => {
    const title = row.querySelector(".source-title").value.trim();
    const url = row.querySelector(".source-url").value.trim();

    // Skip rows left completely empty
    if (title || url) {
      sources.push({ title, url });
    }
  });

  return {
    title: titleInput.value.trim(),
    type: checkedType ? checkedType.value : "",
    notes: notesInput.value,
    sources
  };
}

// Checks the same rules as the Entry model, so most problems are caught
// before anything is sent. Returns true if the form is valid.
function validateForm(entry) {
  let isValid = true;

  if (!entry.title) {
    showFieldError("title", "Enter a title.");
    titleInput.setAttribute("aria-invalid", "true");
    isValid = false;
  }

  if (!entry.type) {
    showFieldError("type", "Choose Question or Discovery.");
    isValid = false;
  }

  // A source with a URL but no title isn't allowed
  sourceList.querySelectorAll(".source-row").forEach((row) => {
    const titleInput = row.querySelector(".source-title");
    const urlInput = row.querySelector(".source-url");

    if (!titleInput.value.trim() && urlInput.value.trim()) {
      showFieldError("sources", "Each source needs a title.");
      titleInput.setAttribute("aria-invalid", "true");
      isValid = false;
    }
  });

  return isValid;
}

// ---------- Saving ----------

form.addEventListener("submit", async (event) => {
  // Stop the browser's default form submission (which would reload the page)
  event.preventDefault();
  clearMessages();

  const entry = readForm();

  if (!validateForm(entry)) {
    console.warn("Entry not saved: the form has validation errors.");
    return;
  }

  // Prevent double-saving while the request is in progress
  saveButton.disabled = true;
  saveButton.textContent = "Saving…";

  try {
    if (entryId) {
      await updateEntry(entryId, entry);
    } else {
      await createEntry(entry);
    }

    // A new entry goes to the Research Library (see USER_FLOWS.md).
    // An edited entry goes back to its Entry View, where editing started.
    window.location.href = entryId ? `/entry.html?id=${entryId}` : "/library.html";
  } catch (error) {
    console.error("Save failed:", error);

    if (error.status === 400) {
      showFormMessage(`The entry couldn't be saved: ${error.message}`);
    } else if (error.status === 404) {
      showFormMessage("This entry no longer exists, so it couldn't be saved.");
    } else if (error.status === 413) {
      // express.json() refuses request bodies over 100kb
      showFormMessage("This entry is too large to save. Try shortening the notes.");
    } else {
      showFormMessage("The entry couldn't be saved. Check that the server is running and try again.");
    }

    saveButton.disabled = false;
    saveButton.textContent = "Save";
  }
});

// ---------- Edit mode: load the existing entry ----------

async function loadEntry() {
  document.querySelector("h1").textContent = "Edit Research Entry";
  document.title = "Edit Research Entry — Rabbit Tracks Journal";
  cancelLink.href = `/entry.html?id=${entryId}`;

  // Hide the form until the entry has loaded
  form.hidden = true;
  showFormMessage("Loading entry…");

  try {
    const entry = await getEntry(entryId);

    titleInput.value = entry.title;
    form.querySelector(`input[name="type"][value="${entry.type}"]`).checked = true;
    notesInput.value = entry.notes;
    entry.sources.forEach((source) => addSourceRow(source));

    formMessage.hidden = true;
    form.hidden = false;
  } catch (error) {
    console.error("Loading entry failed:", error);

    if (error.status === 404) {
      showFormMessage("This entry couldn't be found. It may have been deleted.");
    } else if (error.status === 400) {
      showFormMessage("This link doesn't point to a valid entry.");
    } else {
      showFormMessage("The entry couldn't be loaded. Check that the server is running and try again.");
    }
  }
}

if (entryId) {
  loadEntry();
}
