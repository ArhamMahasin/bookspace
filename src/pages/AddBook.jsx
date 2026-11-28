import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBooksContext } from "../context/BookContext";

function AddBook() {
  const navigate = useNavigate();
  const { addLocalBook } = useBooksContext();

  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "",
    year: "",
    description: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    setSuccess(false);
  }

  function validate() {
    const newErrors = {};

    if (!form.title.trim()) {
      newErrors.title = "Book title is required.";
    } else if (form.title.trim().length < 2) {
      newErrors.title = "Title must contain at least 2 characters.";
    }

    if (!form.author.trim()) {
      newErrors.author = "Author name is required.";
    } else if (form.author.trim().length < 2) {
      newErrors.author = "Author must contain at least 2 characters.";
    }

    if (!form.category) {
      newErrors.category = "Please select a category.";
    }

    if (form.year) {
      const year = Number(form.year);

      if (
        !Number.isInteger(year) ||
        year < 0 ||
        year > new Date().getFullYear()
      ) {
        newErrors.year = "Please enter a valid publication year.";
      }
    }

    return newErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validate();

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    addLocalBook({
      title: form.title.trim(),
      author: form.author.trim(),
      category: form.category,
      year: form.year || "Unknown",
      description: form.description.trim(),
      cover: null,
    });

    setSuccess(true);

    setForm({
      title: "",
      author: "",
      category: "",
      year: "",
      description: "",
    });
  }

  return (
    <div className="add-book-page">
      <div className="page-heading">
        <span className="section-subtitle">PERSONAL LIBRARY</span>
        <h1>Add a Book</h1>
        <p>Add your own book record to BookSpace.</p>
      </div>

      <div className="form-container">
        {success && (
          <div className="success-message">
            Book successfully added to your local library!
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-field">
            <label htmlFor="title">Book Title *</label>

            <input
              id="title"
              name="title"
              type="text"
              placeholder="Enter book title"
              value={form.title}
              onChange={handleChange}
            />

            {errors.title && <span className="form-error">{errors.title}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="author">Author *</label>

            <input
              id="author"
              name="author"
              type="text"
              placeholder="Enter author name"
              value={form.author}
              onChange={handleChange}
            />

            {errors.author && (
              <span className="form-error">{errors.author}</span>
            )}
          </div>

          <div className="form-row">
            <div className="form-field">
              <label htmlFor="category">Category *</label>

              <select
                id="category"
                name="category"
                value={form.category}
                onChange={handleChange}
              >
                <option value="">Select category</option>
                <option value="Fiction">Fiction</option>
                <option value="Science">Science</option>
                <option value="History">History</option>
                <option value="Biography">Biography</option>
                <option value="Technology">Technology</option>
                <option value="Business">Business</option>
                <option value="Education">Education</option>
                <option value="Other">Other</option>
              </select>

              {errors.category && (
                <span className="form-error">{errors.category}</span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="year">Publication Year</label>

              <input
                id="year"
                name="year"
                type="number"
                placeholder="e.g. 2024"
                value={form.year}
                onChange={handleChange}
              />

              {errors.year && <span className="form-error">{errors.year}</span>}
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="description">Description</label>

            <textarea
              id="description"
              name="description"
              rows="5"
              placeholder="Write a short description about this book..."
              value={form.description}
              onChange={handleChange}
            />
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="cancel-button"
              onClick={() => navigate("/")}
            >
              Cancel
            </button>

            <button type="submit" className="submit-button">
              Add Book
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddBook;
