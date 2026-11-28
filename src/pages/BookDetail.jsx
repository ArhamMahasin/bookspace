import { useParams, Link } from "react-router-dom";
import useBookDetail from "../hooks/useBookDetail";
import { useBooksContext } from "../context/BookContext";
import EmptyState from "../components/EmptyState";

function BookDetail() {
  const { bookId } = useParams();

  const { book, loading, error } = useBookDetail(bookId);

  const {
    favorites,
    collection,
    toggleFavorite,
    addToCollection,
    removeFromCollection,
  } = useBooksContext();

  if (loading) {
    return (
      <div className="detail-loading">
        <div className="loading-spinner"></div>
        <p>Loading book details...</p>
      </div>
    );
  }

  if (error || !book) {
    return (
      <div>
        <EmptyState
          icon="!"
          title="Book not found"
          message={error || "The requested book could not be found."}
        />

        <div className="empty-state-action">
          <Link to="/explore" className="hero-button">
            Back to Explore
          </Link>
        </div>
      </div>
    );
  }

  const isFavorite = favorites.some(
    (item) => String(item.id) === String(book.id),
  );

  const isInCollection = collection.some(
    (item) => String(item.id) === String(book.id),
  );

  const bookForStorage = {
    id: book.id,
    title: book.title,
    author: "Unknown Author",
    year: book.firstPublishDate,
    category: book.subjects?.[0] || "Uncategorized",
    cover: book.cover,
    description: book.description,
  };

  return (
    <div className="detail-page">
      <Link to="/explore" className="back-link">
        ← Back to Explore
      </Link>

      <div className="detail-container">
        <div className="detail-cover">
          {book.cover ? (
            <img src={book.cover} alt={`Cover ${book.title}`} />
          ) : (
            <div className="detail-cover-placeholder">
              <span>▤</span>
              <h3>{book.title}</h3>
            </div>
          )}
        </div>

        <div className="detail-information">
          <span className="section-subtitle">BOOK DETAILS</span>

          <h1>{book.title}</h1>

          <div className="detail-author">
            Author information may be unavailable in this record.
          </div>

          <div className="detail-meta">
            <div>
              <span>First Published</span>
              <strong>{book.firstPublishDate}</strong>
            </div>

            <div>
              <span>Subjects</span>
              <strong>{book.subjects?.length || 0}</strong>
            </div>
          </div>

          <div className="detail-description">
            <h2>About this book</h2>
            <p>{book.description}</p>
          </div>

          {book.subjects?.length > 0 && (
            <div className="detail-subjects">
              <h3>Subjects</h3>

              <div className="subject-list">
                {book.subjects.slice(0, 10).map((subject) => (
                  <span key={subject} className="subject-tag">
                    {subject}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="detail-actions">
            <button
              type="button"
              className={
                isFavorite ? "action-button favorited" : "action-button"
              }
              onClick={() => toggleFavorite(bookForStorage)}
            >
              {isFavorite ? "♥ Remove Favorite" : "♡ Add Favorite"}
            </button>

            <button
              type="button"
              className="action-button primary-action"
              onClick={() =>
                isInCollection
                  ? removeFromCollection(book.id)
                  : addToCollection(bookForStorage)
              }
            >
              {isInCollection
                ? "✓ Remove from Collection"
                : "+ Add to Collection"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookDetail;
