import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  function handleSearch(event) {
    event.preventDefault();

    const keyword = search.trim();

    if (!keyword) return;

    navigate(`/explore?q=${encodeURIComponent(keyword)}`);
    setSearch("");
  }

  return (
    <header className="navbar">
      <form className="navbar-search" onSubmit={handleSearch}>
        <span className="search-icon">⌕</span>

        <input
          type="search"
          placeholder="Search books, authors, genres..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <kbd>Enter</kbd>
      </form>

      <div className="navbar-right">
        <div className="welcome-text">
          <span>Welcome back,</span>
          <strong>Book Lover ✨</strong>
        </div>

        <button
          className="notification-button"
          type="button"
          aria-label="Notifications"
        >
          ♧<span className="notification-dot"></span>
        </button>

        <div className="navbar-avatar">A</div>
      </div>
    </header>
  );
}

export default Navbar;
