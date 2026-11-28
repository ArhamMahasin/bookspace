import { Link } from "react-router-dom";
import { useBooksContext } from "../context/BookContext";
import EmptyState from "../components/EmptyState";

function Favorites() {
  const { favorites, toggleFavorite } = useBooksContext();

  return (
    <div className="favorites-page">
      <div className="page-heading">
        <span className="section-subtitle">YOUR PERSONAL LIBRARY</span>
        <h1>Favorite Books</h1>
        <p>Books that you love and want to keep close.</p>
      </div>

      {favorites.length === 0 ? (
        <div>
          <EmptyState
            icon="♡"
            title="No favorites yet"
            message="Explore books and add your favorites to this page."
          />

          <div className="empty-state-action">
            <Link to="/explore" className="hero-button">
              Discover Books →
            </Link>
          </div>
        </div>
      ) : (
        <div className="saved-book-grid">
          {favorites.map((book) => (
            <article className="saved-book-card" key={book.id}>
              <Link to={`/books/${encodeURIComponent(book.id)}`}>
                {book.cover ? (
                  <img src={book.cover} alt={`Cover ${book.title}`} />
                ) : (
                  <div className="saved-cover-placeholder">▤</div>
                )}
              </Link>

              <div className="saved-book-info">
                <h3>{book.title}</h3>
                <p>{book.author}</p>

                <button type="button" onClick={() => toggleFavorite(book)}>
                  ♥ Remove
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;
