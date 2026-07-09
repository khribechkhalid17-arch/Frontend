import React from "react";

const FALLBACK_IMAGE = "https://via.placeholder.com/300x440?text=No+Cover";

function BookCard({ book, onEdit, onDelete }) {
  return (
    <div className="book-card">
      <img
        src={book.coverImage || FALLBACK_IMAGE}
        alt={book.title}
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = FALLBACK_IMAGE;
        }}
      />
      <div className="book-info">
        <h3>{book.title}</h3>
        <p className="author">{book.author}</p>
        <span className="genre">{book.genre}</span>
        <p className="rating">
          {book.rating > 0 ? "⭐".repeat(Math.round(book.rating)) : "No rating yet"}
          {book.rating > 0 && ` (${book.rating})`}
        </p>
        {book.year && <p className="year">📅 {book.year}</p>}
        {book.description && <p className="desc">{book.description}</p>}
        <div className="card-buttons">
          <button onClick={() => onEdit(book)} aria-label="Edit book">
            ✏️ Edit
          </button>
          <button
            onClick={() => onDelete(book._id)}
            className="delete"
            aria-label="Delete book"
          >
            🗑️ Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default BookCard;
