// Shared code for showing a source (Entry View and Sources page).
// Load this file before the page script that uses it.

// Only http:// and https:// addresses become clickable links.
// Anything else (for example "javascript:...") is shown as plain text.
function isWebAddress(url) {
  return url.startsWith("http://") || url.startsWith("https://");
}

// Builds one <li> for a source. All text is set with textContent.
function createSourceItem(source) {
  const item = document.createElement("li");

  if (source.url && isWebAddress(source.url)) {
    const link = document.createElement("a");
    link.href = source.url;
    link.textContent = source.title;
    link.target = "_blank";              // open sources in a new tab
    link.rel = "noopener noreferrer";
    item.append(link);
  } else {
    item.textContent = source.title;
  }

  // Show the address under the title so it's visible without clicking
  if (source.url) {
    const url = document.createElement("span");
    url.className = "source-url-text";
    url.textContent = source.url;
    item.append(url);
  }

  return item;
}
