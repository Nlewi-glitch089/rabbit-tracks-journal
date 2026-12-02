// One entry in a list: its title (linking to the entry), type, and last updated date,
// plus the start of its notes when showPreview is true (the Dashboard leaves it out).

import { Link } from "react-router";
import { typeLabels, formatDate } from "../entryHelpers.js";

const PREVIEW_LENGTH = 160; // characters of notes shown in the preview

function EntryListItem({ entry, showPreview = true }) {
  const preview = entry.notes.length > PREVIEW_LENGTH
    ? `${entry.notes.slice(0, PREVIEW_LENGTH).trim()}…`
    : entry.notes;

  return (
    <li className="entry-item">
      <Link className="entry-title" to={`/entries/${entry._id}`}>
        {entry.title}
      </Link>

      <p className="entry-meta">
        <span className={`type-label type-${entry.type}`}>{typeLabels[entry.type]}</span>
        {` Updated ${formatDate(entry.updatedAt)}`}
      </p>

      {showPreview && entry.notes.trim() !== "" && (
        <p className="entry-preview">{preview}</p>
      )}
    </li>
  );
}

export default EntryListItem;
