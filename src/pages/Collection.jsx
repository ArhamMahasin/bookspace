import { Link } from "react-router-dom";
import { useBooksContext } from "../context/BookContext";
import EmptyState from "../components/EmptyState";

function Collection() {
  const { collection, localBooks, removeFromCollection, removeLocalBook } =
    useBooksContext();

  const totalBooks = collection.length + localBooks.length;

  return (
    <div className="saved-page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">YOUR LIBRARY</span>
          <h1>My Collection</h1>
          <p>All the books you have collected in one place.</p>
        </div>

        <div className="saved-count">
          <strong>{totalBooks}</strong>
          <span>Total Books</span>
        </div>
      </div>

      <section className="saved-section">
        <div className="section-heading">
          <div>
            <h2>Saved Books</h2>
            <p>Books collected from Open Library.</p>
          </div>

          <span>{collection.length} books</span>
        </div>

        {collection.length === 0 ? (
          <div>
            <EmptyState
              icon="▤"
              title="No saved books yet"
              message="Explore the catalog and add books to your collection."
            />
            <div className="empty-state-action">
              <Link to="/explore" className="primary-button">
                Explore Books
              </Link>
            </div>
          </div>
        ) : (
          <div className="saved-grid">
            {collection.map((book) => (
              <article className="saved-card" key={book.id}>
                <Link to={`/books/${encodeURIComponent(book.id)}`}>
                  <div className="saved-cover">
                    {book.cover ? (
                      <img src={book.cover} alt={`Cover of ${book.title}`} />
                    ) : (
                      <div className="cover-placeholder">
                        <span>No Cover</span>
                      </div>
                    )}
                  </div>

                  <div className="saved-info">
                    <h3>{book.title}</h3>
                    <p>{book.author || "Unknown Author"}</p>
                    {book.year && <span>{book.year}</span>}
                  </div>
                </Link>

                <button
                  type="button"
                  className="remove-button"
                  onClick={() => removeFromCollection(book.id)}
                >
                  Remove
                </button>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="saved-section">
        <div className="section-heading">
          <div>
            <h2>My Books</h2>
            <p>Books you have added manually.</p>
          </div>

          <span>{localBooks.length} books</span>
        </div>

        {localBooks.length === 0 ? (
          <div>
            <EmptyState
              icon="＋"
              title="No personal books yet"
              message="Add your own book details to build your library."
            />
            <div className="empty-state-action">
              <Link to="/add-book" className="primary-button">
                Add a Book
              </Link>
            </div>
          </div>
        ) : (
          <div className="saved-grid">
            {localBooks.map((book) => (
              <article className="saved-card" key={book.id}>
                <div className="saved-cover">
                  <div className="cover-placeholder">
                    <span>My Book</span>
                  </div>
                </div>

                <div className="saved-info">
                  <h3>{book.title}</h3>
                  <p>{book.author}</p>
                  <span>{book.category}</span>
                  {book.year && <span>{book.year}</span>}
                </div>

                <button
                  type="button"
                  className="remove-button"
                  onClick={() => removeLocalBook(book.id)}
                >
                  Remove
                </button>
              </article>
            ))}
          </div>
        )}
      </section>

      <div className="collection-footer">
        <Link to="/add-book" className="primary-button">
          + Add New Book
        </Link>
      </div>
    </div>
  );
}

export default Collection;
