// Search state belongs to the parent page; this component receives its value and callback.
function SearchBar({ search, onSearchChange, onClear }) {
  return (
    <div className="search-control">
      <span className="search-symbol">⌕</span>
      <input
        type="search"
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="SEARCH EQUIPMENT BY NAME..."
        aria-label="Search equipment by name"
      />
      {search && <button type="button" className="clear-search" onClick={onClear}>CLEAR ×</button>}
    </div>
  );
}

export default SearchBar;