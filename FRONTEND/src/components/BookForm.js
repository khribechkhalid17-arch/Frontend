import React, { useState, useEffect } from "react";

const initialState = {
  title: "",
  author: "",
  genre: "Novel",
  description: "",
  rating: 0,
  coverImage: "",
  year: "",
};

const genres = [
  "Novel",
  "Science-Fiction",
  "Fantasy",
  "Thriller",
  "Biography",
  "History",
  "Other",
];

function BookForm({ onSubmit, editingBook, onCancel }) {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingBook) setForm(editingBook);
    else setForm(initialState);
    setErrors({});
  }, [editingBook]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const next = {};
    if (!form.title.trim()) next.title = "Title is required";
    if (!form.author.trim()) next.author = "Author is required";
    if (form.rating !== "" && (form.rating < 0 || form.rating > 5))
      next.rating = "Rating must be between 0 and 5";
    if (form.year && (form.year < 0 || form.year > new Date().getFullYear()))
      next.year = "Enter a valid year";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(form);
    setForm(initialState);
  };

  return (
    <form onSubmit={handleSubmit} className="book-form" noValidate>
      <h2>{editingBook ? "✏️ Edit" : "➕ Add"} a book</h2>

      <input
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Title"
      />
      {errors.title && <span className="field-error">{errors.title}</span>}

      <input
        name="author"
        value={form.author}
        onChange={handleChange}
        placeholder="Author"
      />
      {errors.author && <span className="field-error">{errors.author}</span>}

      <select name="genre" value={form.genre} onChange={handleChange}>
        {genres.map((g) => (
          <option key={g} value={g}>
            {g}
          </option>
        ))}
      </select>

      <input
        name="year"
        type="number"
        value={form.year}
        onChange={handleChange}
        placeholder="Year"
      />
      {errors.year && <span className="field-error">{errors.year}</span>}

      <input
        name="rating"
        type="number"
        min="0"
        max="5"
        step="0.5"
        value={form.rating}
        onChange={handleChange}
        placeholder="Rating (0-5)"
      />
      {errors.rating && <span className="field-error">{errors.rating}</span>}

      <input
        name="coverImage"
        value={form.coverImage}
        onChange={handleChange}
        placeholder="Cover image URL"
      />
      <textarea
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="Description"
      />
      <div className="form-buttons">
        <button type="submit">{editingBook ? "Update" : "Add"}</button>
        {editingBook && (
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default BookForm;
