function SearchBar({
  searchTerm,
  setSearchTerm
}) {

  return (

    <input
      type="text"
      placeholder="Search employee"
      value={searchTerm}
      onChange={(e) =>
        setSearchTerm(e.target.value)
      }
    />

  );

}

export default SearchBar;