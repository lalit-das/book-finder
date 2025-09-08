import React from 'react';

function BookCard({ book }) {
  const coverUrl = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
    : 'https://via.placeholder.com/150x200?text=No+Cover';

  return (
    <div className="book-card">
      <img src={coverUrl} alt={book.title} />
      <h3>{book.title}</h3>
      <p><strong>Author:</strong> {book.author_name?.join(', ') || 'Unknown'}</p>
      <p><strong>First Published:</strong> {book.first_publish_year || 'N/A'}</p>
      <a
        href={`https://openlibrary.org${book.key}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        More Details
      </a>
    </div>
  );
}

export default BookCard;
