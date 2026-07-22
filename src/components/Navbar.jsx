
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <svg className="navbar-logo-icon" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8 8L20 16L8 24" stroke="url(#logo-grad)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M14 8L26 16L14 24" stroke="url(#logo-grad)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity="0.7"/>
            <defs>
              <linearGradient id="logo-grad" x1="8" y1="8" x2="26" y2="24" gradientUnits="userSpaceOnUse">
                <stop stopColor="#6366f1" />
                <stop offset="1" stopColor="#a855f7" />
              </linearGradient>
            </defs>
          </svg>
          <span className="navbar-logo-text">Fiance Move</span>
        </div>

        <div className="navbar-links">
          <a href="#future" className="navbar-link">
            Future
          </a>
          <a href="#pricing" className="navbar-link">
            Pricing
          </a>
          <a href="#blog" className="navbar-link">
            Blog
          </a>
          <a href="#about" className="navbar-link">
            About
          </a>
          <a href="#contact" className="navbar-link">
            Contact
          </a>
        </div>

        <div className="navbar-actions">
          <button className="btn-signin">
            Sign in
          </button>
          <button className="btn-signup">
            Get started
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
