import React from 'react';
import BookCard from './BookCard.jsx';

function BookList({ books }) {
  if (!books.length) return <p>No results found.</p>;
  return (
    <div className="book-list">
      {books.map(book => (
        <BookCard key={book.key} book={book} />
      ))}
    </div>
  );
}

export default BookList;
