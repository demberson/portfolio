import { Link } from 'react-router-dom';
import '../styles/Header.css';

function Header() {
  return (
    <header className="site-header">
      <div className ="header-content">
        <Link to="/" className="portfolio-title">
          Dillon Emberson
        </Link>

        <div className="social-links">
          <a
            href="https://github.com/demberson"
            target="_blank"
            rel="noreferrer"
            className="social-link"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/demberson"
            target="_blank"
            rel="noreferrer"
            className="social-link"
          >
            LinkedIn
          </a>
          <a
            href="/resume"
            target="_blank"
            rel="noreferrer"
            className="social-link"
          >
            Resume
          </a>
        </div>

        <h2 className="section-title projects-title">Projects</h2>

        <nav className="header-nav">
          <Link to="/gif-to-ascii" className="nav-button">
            GIF to ASCII
          </Link>
          <Link to="/egg-game" className="nav-button">
            Egg Game
          </Link>
          <Link to="/uncanny-face-detector" className="nav-button">
            Uncanny Face Filter
          </Link>
        </nav>

      </div>
    </header>
  );
}

export default Header;