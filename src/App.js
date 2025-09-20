import React, { useState } from 'react';
import './App.css';

function App() {
  const [query, setQuery] = useState('');
  const [books, setBooks] = useState([]);

  const handleSearch = async (e) => {
    e.preventDefault();
    const res = await fetch(`http://localhost:5000/search?query=${query}`);
    const data = await res.json();
    setBooks(data);
  };

  return (
    <div className="container">
      <h1>🦉Favorite Book Library</h1>
      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search books or authors"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      <ul className="book-list">
  {books.map((book, index) => (
    <li key={index} className="book-item">
      <strong>{book.title}</strong><br />
      <em>by {book.author_name}</em><br />
      <span>Available: {book.available_copies} copies</span>
    </li>
  ))}
</ul>

    </div>
  );
}

export default App;
