import { Link } from 'react-router-dom';

function Navbar({ toggleDarkMode, darkMode }) {
  return (
    <nav className="nav">
      <div className="nav-content">
        <Link to="/" className="nav-logo">Zameen</Link>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/dashboard">Stats</Link>
          <button onClick={toggleDarkMode} className="theme-toggle">
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
