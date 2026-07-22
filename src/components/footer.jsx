import './footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="footer-logo-text">Fiance Move</span>
          </div>
        </div>

        <div className="footer-links-grid">
          <div className="footer-column">
            <h4 className="footer-heading">Company</h4>
            <ul className="footer-list">
              <li><a href="#home" className="footer-link">Home</a></li>
              <li><a href="#pricing" className="footer-link">Pricing</a></li>
              <li><a href="#about" className="footer-link">About</a></li>
              <li><a href="#blog" className="footer-link">Blog</a></li>
              <li><a href="#contact" className="footer-link">Contact</a></li>
              <li><a href="#login" className="footer-link">Login</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4 className="footer-heading">Help</h4>
            <ul className="footer-list">
              <li><a href="#contact" className="footer-link">Contact us</a></li>
              <li><a href="#policies" className="footer-link">Our Policies</a></li>
              <li><a href="#account" className="footer-link">Account</a></li>
              <li><a href="#terms" className="footer-link">Terms & Condition</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4 className="footer-heading">Social</h4>
            <ul className="footer-list">
              <li><a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="footer-link">Facebook</a></li>
              <li><a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="footer-link">Instagram</a></li>
              <li><a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="footer-link">Twitter</a></li>
              <li><a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="footer-link">LinkedIn</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Fiance Move. All rights reserved.</p>
        <div className="footer-bottom-links">
          <a href="#policies" className="footer-bottom-link">Privacy Policy</a>
          <a href="#terms" className="footer-bottom-link">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;