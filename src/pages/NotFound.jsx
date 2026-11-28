import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="not-found-page">
      <span className="not-found-code">404</span>
      <h1>Page not found</h1>
      <p>Looks like this page doesn't exist or the book has moved.</p>

      <Link to="/" className="hero-button">
        Back to Home →
      </Link>
    </div>
  );
}

export default NotFound;
