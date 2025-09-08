import React, { useState } from 'react';
import SearchBar from './components/SearchBar.jsx';
import BookList from './components/BookList.jsx';
import Loader from './components/Loader.jsx';
import './App.css';

function App() {
  const [query, setQuery] = useState('');
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (searchType, value) => {
    setLoading(true);
    setQuery(value);
    const url = `https://openlibrary.org/search.json?${searchType}=${encodeURIComponent(value)}`;
    const response = await fetch(url);
    const data = await response.json();
    setBooks(data.docs || []);
    setLoading(false);
  };
  const logoUrl = "https://user-gen-media-assets.s3.amazonaws.com/gpt4o_images/8c7be29f-a8ee-479c-a033-fdef835e0b91.png";


  return (
    <div className="app-container">
       <img src={logoUrl} alt="Book Finder Logo" className="app-logo" />
      <h1>Book Finder</h1>
      <SearchBar onSearch={handleSearch} />
      {loading ? <Loader /> : <BookList books={books} />}
    </div>
  );
}

export default App;
