// Sources page script.
// Lists the sources from every entry in one flat list. Each source links back to its entry.
// Sources are stored inside entries, so this page loads all entries and collects their sources.
// Uses getEntries from api.js and createSourceItem from source-item.js.

const sourcesMessage = document.getElementById("sources-message");
const sourceList = document.getElementById("source-list");

function showSourcesMessage(text) {
  sourcesMessage.textContent = text;
  sourcesMessage.hidden = false;
}

// Builds one <li>: the source (same as on the Entry View),
// then a "From: <entry title>" line linking to the entry it belongs to.
function createSourceWithEntry(source, entry) {
  const item = createSourceItem(source);
  item.classList.add("entry-item"); // same divider lines as the Research Library

  const from = document.createElement("p");
  from.className = "source-from";

  const entryLink = document.createElement("a");
  entryLink.href = `/entry.html?id=${entry._id}`;
  entryLink.textContent = entry.title;

  from.append("From: ", entryLink);
  item.append(from);

  return item;
}

async function loadSources() {
  showSourcesMessage("Loading sources…");

  try {
    // The API sorts entries by most recently updated. Going through them in that
    // order, and through each entry's sources in its saved order, keeps both orders.
    const entries = await getEntries();
    let count = 0;

    entries.forEach((entry) => {
      entry.sources.forEach((source) => {
        sourceList.append(createSourceWithEntry(source, entry));
        count++;
      });
    });

    console.log(`Sources: ${count} sources from ${entries.length} entries`);

    if (count === 0) {
      showSourcesMessage("No sources yet. Sources you add to your research entries will appear here.");
      return;
    }

    sourcesMessage.hidden = true;
  } catch (error) {
    console.error("Loading sources failed:", error);
    showSourcesMessage("Sources couldn't be loaded. Check that the server is running and try again.");
  }
}

loadSources();
