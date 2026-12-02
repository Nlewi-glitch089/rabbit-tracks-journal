// One source: its title, with its address underneath.
// Only http:// and https:// addresses become links. Anything else (like "javascript:...")
// is shown as plain text.
// className and children are optional: the Sources page uses them to add a divider class
// and a "From:" line under the address. The Entry View uses neither.

function isWebAddress(url) {
  return url.startsWith("http://") || url.startsWith("https://");
}

function SourceItem({ source, className, children }) {
  return (
    <li className={className}>
      {source.url && isWebAddress(source.url) ? (
        <a href={source.url} target="_blank" rel="noopener noreferrer">
          {source.title}
        </a>
      ) : (
        source.title
      )}

      {source.url && <span className="source-url-text">{source.url}</span>}

      {children}
    </li>
  );
}

export default SourceItem;
