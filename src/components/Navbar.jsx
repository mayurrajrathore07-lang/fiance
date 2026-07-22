
import { useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav id="home" className="navbar"
    >
      <div className="navbar-container">
        <a href="#home" className="navbar-logo" onClick={closeMobileMenu}>
          <svg className="navbar-logo-icon" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8 8L20 16L8 24" stroke="url(#logo-grad)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M14 8L26 16L14 24" stroke="url(#logo-grad)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity="0.7" />
            <defs>
              <linearGradient id="logo-grad" x1="8" y1="8" x2="26" y2="24" gradientUnits="userSpaceOnUse">
                <stop stopColor="#6366f1" />
                <stop offset="1" stopColor="#a855f7" />
              </linearGradient>
            </defs>
          </svg>
          <span className="navbar-logo-text">Fiance Move</span>
        </a>

        <button
          className={`navbar-hamburger ${isMobileMenuOpen ? "active" : ""}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle navigation menu"
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>

        <div className={`navbar-menu-wrapper ${isMobileMenuOpen ? "active" : ""}`}>
          <div className="navbar-links">
            <a href="#future" className="navbar-link" onClick={closeMobileMenu}>
              Future
            </a>
            <a href="#pricing" className="navbar-link" onClick={closeMobileMenu}>
              Pricing
            </a>
            <a href="#blog" className="navbar-link" onClick={closeMobileMenu}>
              Blog
            </a>
            <a href="#about" className="navbar-link" onClick={closeMobileMenu}>
              About
            </a>
            <a href="#contact" className="navbar-link" onClick={closeMobileMenu}>
              Contact
            </a>
          </div>

          <div className="navbar-actions">
            <button className="btn-signin" onClick={closeMobileMenu}>
              Sign in
            </button>
            <button className="btn-signup" onClick={closeMobileMenu}>
              Get started
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
