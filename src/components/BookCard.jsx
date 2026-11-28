import { Link } from "react-router-dom";

function BookCard({ book }) {
  return (
    <article className="book-card">
      <Link
        to={`/books/${encodeURIComponent(book.id)}`}
        className="book-card-link"
      >
        <div className="book-cover-wrapper">
          {book.cover ? (
            <img
              src={book.cover}
              alt={`Cover buku ${book.title}`}
              className="book-cover"
              loading="lazy"
            />
          ) : (
            <div
              style={{
                height: "100%",
                width: "100%",
                maxWidth: 140,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: 15,
                background: "linear-gradient(145deg, #302747, #1d2034)",
                borderRadius: 5,
                color: "#b5a5ff",
                textAlign: "center",
              }}
            >
              <span style={{ fontSize: 35 }}>▤</span>

              <p
                style={{
                  fontSize: 11,
                  lineHeight: 1.5,
                  color: "#e9eaf5",
                }}
              >
                {book.title}
              </p>
            </div>
          )}
        </div>

        <div className="book-info">
          <span className="book-category">
            {book.category?.length > 25
              ? `${book.category.slice(0, 25)}...`
              : book.category || "Uncategorized"}
          </span>

          <h3>{book.title}</h3>

          <p className="book-author">{book.author}</p>

          <div className="book-meta">
            <span className="book-year">Published {book.year}</span>

            <span className="book-editions">
              {book.editionCount ? `${book.editionCount} editions` : ""}
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}

export default BookCard;
