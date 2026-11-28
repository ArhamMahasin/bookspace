import { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import useBooks from "../hooks/useBooks";
import BookCard from "../components/BookCard";
import EmptyState from "../components/EmptyState";

function Explore() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [retryCount, setRetryCount] = useState(0);

  const queryFromURL = searchParams.get("q") || "";
  const categoryFromURL = searchParams.get("category") || "";
  const pageFromURL = Number(searchParams.get("page")) || 1;
  const sortFromURL = searchParams.get("sort") || "";

  const [searchInput, setSearchInput] = useState(queryFromURL);

  const searchQuery =
    [queryFromURL.trim(), categoryFromURL ? `subject:${categoryFromURL}` : ""]
      .filter(Boolean)
      .join(" ") || "fiction";

  const { books, total, loading, error } = useBooks(searchQuery, {
    page: pageFromURL,
    limit: 12,
    sort: sortFromURL,
    refreshKey: retryCount,
  });

  const totalPages = Math.max(1, Math.ceil(total / 12));

  useEffect(() => {
    setSearchInput(queryFromURL);
  }, [queryFromURL]);

  function handleSearch(event) {
    event.preventDefault();

    const nextParams = new URLSearchParams();

    if (searchInput.trim()) {
      nextParams.set("q", searchInput.trim());
    }

    if (categoryFromURL) {
      nextParams.set("category", categoryFromURL);
    }

    if (sortFromURL) {
      nextParams.set("sort", sortFromURL);
    }

    setSearchParams(nextParams);
  }

  function handleCategoryChange(category) {
    const nextParams = new URLSearchParams(searchParams);

    if (category) {
      nextParams.set("category", category);
    } else {
      nextParams.delete("category");
    }

    nextParams.delete("page");
    setSearchParams(nextParams);
  }

  function handleSortChange(sort) {
    const nextParams = new URLSearchParams(searchParams);

    if (sort) {
      nextParams.set("sort", sort);
    } else {
      nextParams.delete("sort");
    }

    nextParams.delete("page");
    setSearchParams(nextParams);
  }

  function changePage(page) {
    const nextParams = new URLSearchParams(searchParams);

    if (page <= 1) {
      nextParams.delete("page");
    } else {
      nextParams.set("page", String(page));
    }

    setSearchParams(nextParams);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function handleRetry() {
    setRetryCount((current) => current + 1);
  }

  function handleClearSearch() {
    setSearchInput("");
    setSearchParams({});
  }

  return (
    <div className="explore-page">
      <div className="page-heading">
        <span className="section-subtitle">BOOK DISCOVERY</span>
        <h1>Explore Books</h1>
        <p>Discover your next favorite book from millions of titles.</p>
      </div>

      <form className="explore-search" onSubmit={handleSearch}>
        <span className="search-icon">⌕</span>

        <input
          type="search"
          placeholder="Search by title, author, or keyword..."
          value={searchInput}
          onChange={(event) => setSearchInput(event.target.value)}
        />

        <button type="submit">Search</button>

        <button
          type="button"
          className="retry-button"
          onClick={handleClearSearch}
        >
          Clear Search
        </button>
      </form>

      <div className="explore-controls">
        <div className="filter-group">
          <label htmlFor="category-filter">Category</label>

          <select
            id="category-filter"
            value={categoryFromURL}
            onChange={(event) => handleCategoryChange(event.target.value)}
          >
            <option value="">All Categories</option>
            <option value="fiction">Fiction</option>
            <option value="science">Science</option>
            <option value="history">History</option>
            <option value="biography">Biography</option>
            <option value="technology">Technology</option>
            <option value="business">Business</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="sort-filter">Sort By</label>

          <select
            id="sort-filter"
            value={sortFromURL}
            onChange={(event) => handleSortChange(event.target.value)}
          >
            <option value="">Relevance</option>
            <option value="title">Title</option>
            <option value="old">Oldest First</option>
            <option value="new">Newest First</option>
          </select>
        </div>

        <div className="result-count">
          {loading
            ? "Searching books..."
            : `${total.toLocaleString()} results found`}
        </div>
      </div>

      {loading && (
        <div className="book-grid">
          {Array.from({ length: 8 }).map((_, index) => (
            <div className="book-card skeleton-card" key={index}>
              <div className="skeleton-cover" />
              <div className="skeleton-line" />
              <div className="skeleton-line short" />
            </div>
          ))}
        </div>
      )}

      {!loading && error && (
        <EmptyState
          icon="!"
          title="Something went wrong"
          message={error}
          actionLabel="Try Again"
          onAction={handleRetry}
        />
      )}

      {!loading && !error && books.length === 0 && (
        <EmptyState
          icon="⌕"
          title="No books found"
          message="Try another keyword or change the selected category."
          actionLabel="Clear Search"
          onAction={handleClearSearch}
        />
      )}

      {!loading && !error && books.length > 0 && (
        <>
          <div className="book-grid explore-book-grid">
            {books.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <button
                type="button"
                disabled={pageFromURL <= 1}
                onClick={() => changePage(pageFromURL - 1)}
              >
                ← Previous
              </button>

              <span>
                Page {pageFromURL} of {totalPages}
              </span>

              <button
                type="button"
                disabled={pageFromURL >= totalPages}
                onClick={() => changePage(pageFromURL + 1)}
              >
                Next →
              </button>
            </div>
          )}
        </>
      )}

      <div className="explore-back">
        <Link to="/">← Back to Dashboard</Link>
      </div>
    </div>
  );
}

export default Explore;
