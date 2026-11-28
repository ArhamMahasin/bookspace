import { Link } from "react-router-dom";
import BookCard from "../components/BookCard";
import EmptyState from "../components/EmptyState";
import useBooks from "../hooks/useBooks";

const categories = [
  { name: "Fiction", icon: "✦", color: "purple" },
  { name: "Science", icon: "⚛", color: "blue" },
  { name: "History", icon: "◷", color: "orange" },
  { name: "Biography", icon: "♙", color: "green" },
  { name: "Technology", icon: "⌘", color: "pink" },
  { name: "Business", icon: "↗", color: "yellow" },
];

function Home() {
  const { books, total, loading, error } = useBooks("fiction", {
    page: 1,
    limit: 12,
  });

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-eyebrow">YOUR PERSONAL BOOK DISCOVERY</span>

          <h1>
            Find your next
            <br />
            <span>great read.</span>
          </h1>

          <p>
            Explore a world of stories, knowledge, and inspiration. Your next
            favorite book is waiting for you.
          </p>

          <Link to="/explore" className="hero-button">
            Explore Books
            <span>→</span>
          </Link>
        </div>

        <div className="hero-decoration">
          <div className="hero-circle circle-one"></div>
          <div className="hero-circle circle-two"></div>

          <div className="hero-book book-one">
            <img
              src="https://covers.openlibrary.org/b/id/7222246-L.jpg"
              alt="The Great Gatsby book cover"
            />
          </div>

          <div className="hero-book book-two">
            <img
              src="https://covers.openlibrary.org/b/id/10590366-L.jpg"
              alt="Atomic Habits book cover"
            />
          </div>

          <div className="hero-book book-three">
            <img
              src="https://covers.openlibrary.org/b/id/8414556-L.jpg"
              alt="The Alchemist book cover"
            />
          </div>

          <div className="hero-floating-card">
            <span className="floating-star">★</span>
            <div>
              <strong>Open Library</strong>
              <span>Discover millions of books</span>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="stat-card">
          <div className="stat-icon purple-icon">▤</div>
          <div>
            <span className="stat-label">Search Results</span>
            <h2>{loading ? "..." : total.toLocaleString("en-US")}</h2>
            <span className="stat-description">Fiction books available</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon blue-icon">♧</div>
          <div>
            <span className="stat-label">Categories</span>
            <h2>{categories.length}</h2>
            <span className="stat-description">Explore your interests</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon orange-icon">✦</div>
          <div>
            <span className="stat-label">Book Discovery</span>
            <h2>Open Library</h2>
            <span className="stat-description">Powered by a public API</span>
          </div>
        </div>
      </section>

      <section className="category-section">
        <div className="section-heading">
          <div>
            <span className="section-subtitle">BROWSE BY INTEREST</span>
            <h2>Explore Categories</h2>
          </div>

          <Link to="/explore" className="text-link">
            View all <span>→</span>
          </Link>
        </div>

        <div className="category-grid">
          {categories.map((category) => (
            <Link
              to={`/explore?category=${encodeURIComponent(category.name)}`}
              className="category-card"
              key={category.name}
            >
              <div className={`category-icon ${category.color}`}>
                {category.icon}
              </div>

              <span>{category.name}</span>

              <span className="category-arrow">↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="popular-section">
        <div className="section-heading">
          <div>
            <span className="section-subtitle">DISCOVER SOMETHING NEW</span>
            <h2>Explore Fiction</h2>
          </div>

          <Link to="/explore" className="text-link">
            Explore more <span>→</span>
          </Link>
        </div>

        {loading && (
          <div className="book-grid">
            {Array.from({ length: 4 }).map((_, index) => (
              <div className="book-card" key={index} style={{ padding: 15 }}>
                <div
                  style={{
                    height: 190,
                    background: "#252535",
                    borderRadius: 8,
                    animation: "pulse 1.5s infinite",
                  }}
                />

                <div
                  style={{
                    height: 12,
                    background: "#252535",
                    marginTop: 15,
                    borderRadius: 5,
                  }}
                />

                <div
                  style={{
                    height: 10,
                    width: "65%",
                    background: "#252535",
                    marginTop: 10,
                    borderRadius: 5,
                  }}
                />
              </div>
            ))}
          </div>
        )}

        {error && (
          <EmptyState
            icon="!"
            title="Unable to load books"
            message={`${error}. Please check your internet connection and try again.`}
          />
        )}

        {!loading && !error && books.length === 0 && (
          <EmptyState
            title="No books found"
            message="We couldn't find any books at the moment."
          />
        )}

        {!loading && !error && books.length > 0 && (
          <div className="book-grid">
            {books.slice(0, 4).map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        )}
      </section>

      <section className="quote-section">
        <div className="quote-icon">“</div>

        <blockquote>
          A reader lives a thousand lives before he dies. The man who never
          reads lives only one.
        </blockquote>

        <span className="quote-author">— George R. R. Martin</span>
      </section>
    </div>
  );
}

export default Home;
