import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">B</div>
        <span>BookSpace</span>
      </div>

      <div className="sidebar-section">
        <p className="sidebar-label">MENU</p>

        <nav className="sidebar-nav">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
          >
            <span className="nav-icon">⌂</span>
            <span>Dashboard</span>
          </NavLink>

          <NavLink
            to="/explore"
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
          >
            <span className="nav-icon">⌕</span>
            <span>Explore Books</span>
          </NavLink>

          <NavLink
            to="/favorites"
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
          >
            <span className="nav-icon">♡</span>
            <span>Favorites</span>
          </NavLink>

          <NavLink
            to="/collection"
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
          >
            <span className="nav-icon">▤</span>
            <span>My Collection</span>
          </NavLink>
        </nav>
      </div>

      <div className="sidebar-section">
        <p className="sidebar-label">PERSONAL</p>

        <nav className="sidebar-nav">
          <NavLink
            to="/add-book"
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
          >
            <span className="nav-icon">＋</span>
            <span>Add a Book</span>
          </NavLink>
        </nav>
      </div>

      <div className="sidebar-bottom">
        <div className="sidebar-help">
          <div className="help-icon">✦</div>
          <p>Discover your next favorite book.</p>
          <span>Explore thousands of books around the world.</span>
        </div>

        <div className="sidebar-footer">
          <div className="avatar">A</div>
          <div className="user-info">
            <strong>BookSpace User</strong>
            <span>Book Enthusiast</span>
          </div>
          <span className="footer-dots">···</span>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
