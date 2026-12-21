function SearchBar({ value, onChange, onClear }) {
  return (
    <div className="search-field">
      <svg
        className="search-icon"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="10.8" cy="10.8" r="6.8" />
        <path d="m16 16 4.2 4.2" />
      </svg>
      <input
        aria-label="Search students by name or course"
        type="search"
        placeholder="Search students by name or course..."
        value={value}
        onChange={onChange}
      />
      {value && (
        <button
          className="clear-search"
          type="button"
          onClick={onClear}
          aria-label="Clear search"
        >
          Clear
        </button>
      )}
    </div>
  );
}

export default SearchBar;
