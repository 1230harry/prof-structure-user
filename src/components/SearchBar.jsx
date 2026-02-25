function SearchBar({ search, setSearch, reloadUsers }) {
  return (
    <div>
      <input
        type="text"
        placeholder="Search user..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button onClick={reloadUsers}>Reload Users</button>
    </div>
  );
}

export default SearchBar;

//  Receives props
//  No business logic
//  Pure UI component
