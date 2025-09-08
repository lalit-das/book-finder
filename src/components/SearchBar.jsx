import React, { useState } from 'react';

function SearchBar({ onSearch }) {
  const [searchType, setSearchType] = useState('title');
  const [value, setValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (value.trim()) {
      onSearch(searchType, value.trim());
    }
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <select value={searchType} onChange={e => setSearchType(e.target.value)}>
        <option value="title">Title</option>
        <option value="author">Author</option>
        <option value="subject">Subject</option>
        <option value="isbn">ISBN</option>
      </select>
      <input
        type="text"
        placeholder={`Search by ${searchType}...`}
        value={value}
        onChange={e => setValue(e.target.value)}
        required
      />
      <button type="submit">Search</button>
    </form>
  );
}

export default SearchBar;
