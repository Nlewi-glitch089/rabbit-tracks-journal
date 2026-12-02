// One source: its title, with its address underneath.
// Only http:// and https:// addresses become links. Anything else (like "javascript:...")
// is shown as plain text.

function isWebAddress(url) {
  return url.startsWith("http://") || url.startsWith("https://");
}

function SourceItem({ source }) {
  return (
    <li>
      {source.url && isWebAddress(source.url) ? (
        <a href={source.url} target="_blank" rel="noopener noreferrer">
          {source.title}
        </a>
      ) : (
        source.title
      )}

      {source.url && <span className="source-url-text">{source.url}</span>}
    </li>
  );
}

export default SourceItem;
