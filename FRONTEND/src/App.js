import React, { useState, useEffect, useCallback } from "react";
import BookForm from "./components/BookForm";
import BookCard from "./components/BookCard";
import * as api from "./api/bookApi";
import "./App.css";

const genres = [
  "",
  "Novel",
  "Science-Fiction",
  "Fantasy",
  "Thriller",
  "Biography",
  "History",
  "Other",
];

const sortOptions = [
  { value: "recent", label: "Most recent" },
  { value: "rating", label: "Top rated" },
  { value: "title", label: "Title (A-Z)" },
  { value: "year", label: "Newest year" },
];

function App() {
  const [books, setBooks] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [editingBook, setEditingBook] = useState(null);
  const [search, setSearch] = useState("");
  const [genreFilter, setGenreFilter] = useState("");
  const [sort, setSort] = useState("recent");
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchBooks = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.getBooks({ search, genre: genreFilter, sort });
      setBooks(data);
    } catch (err) {
      showToast(err.response?.data?.message || "Unable to load books", "error");
    } finally {
      setLoading(false);
    }
  }, [search, genreFilter, sort]);

  const fetchRecommendations = useCallback(async () => {
    try {
      const { data } = await api.getRecommendations();
      setRecommendations(data);
    } catch (err) {
      console.error(err);
    }
  }, []);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);
  useEffect(() => {
    fetchRecommendations();
  }, [fetchRecommendations]);

  const handleSubmit = async (book) => {
    try {
      if (editingBook) {
        await api.updateBook(editingBook._id, book);
        setEditingBook(null);
        showToast("Book updated");
      } else {
        await api.createBook(book);
        showToast("Book added");
      }
      fetchBooks();
      fetchRecommendations();
    } catch (err) {
      showToast(err.response?.data?.message || err.message, "error");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this book?")) return;
    try {
      await api.deleteBook(id);
      showToast("Book deleted");
      fetchBooks();
      fetchRecommendations();
    } catch (err) {
      showToast(err.response?.data?.message || "Unable to delete book", "error");
    }
  };

  return (
    <div className="app">
      {toast && <div className={`toast toast-${toast.type}`}>{toast.message}</div>}
      <header>
        <h1>📚 Book Recommendations</h1>
        <p className="tagline">Curate, discover and manage your reading list</p>
      </header>
      <div className="container">
        <aside>
          <BookForm
            onSubmit={handleSubmit}
            editingBook={editingBook}
            onCancel={() => setEditingBook(null)}
          />
        </aside>
        <main>
          {recommendations.length > 0 && (
            <section className="recommendations">
              <h2>⭐ Our recommendations</h2>
              <div className="book-grid">
                {recommendations.map((b) => (
                  <BookCard
                    key={b._id}
                    book={b}
                    onEdit={setEditingBook}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            </section>
          )}
          <section className="filters">
            <input
              type="text"
              placeholder="🔍 Search by title or author..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select
              value={genreFilter}
              onChange={(e) => setGenreFilter(e.target.value)}
            >
              {genres.map((g) => (
                <option key={g} value={g}>
                  {g || "All genres"}
                </option>
              ))}
            </select>
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              {sortOptions.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </section>
          <section>
            <h2>All books ({books.length})</h2>
            {loading ? (
              <div className="state-message">Loading books…</div>
            ) : books.length === 0 ? (
              <div className="state-message">
                No books match your search yet. Try adding one!
              </div>
            ) : (
              <div className="book-grid">
                {books.map((b) => (
                  <BookCard
                    key={b._id}
                    book={b}
                    onEdit={setEditingBook}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}

export default App;
