// A search box with a Clear button.
// The page using it keeps the search text in its state and passes it in as `value`;
// typing calls onChange with the new text (a "controlled" input).

import { useRef } from "react";

function SearchBox({ value, onChange, placeholder, disabled = false }) {
  // A ref points to the <input> itself, so Clear can put the cursor back in it
  const inputRef = useRef(null);

  function clearSearch() {
    onChange("");
    inputRef.current.focus();
  }

  return (
    <div className="search">
      <label htmlFor="search-input">Search</label>
      <div className="search-row">
        <input
          ref={inputRef}
          type="search"
          id="search-input"
          placeholder={placeholder}
          autoComplete="off"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          disabled={disabled}
        />
        <button type="button" className="button button-secondary" onClick={clearSearch} hidden={value === ""}>
          Clear
        </button>
      </div>
    </div>
  );
}

export default SearchBox;
