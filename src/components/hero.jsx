import { useState } from 'react';
import "./hero.css";

function Hero() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Subscribed: ${email}`);
    setEmail('');
  };

  return (
    <section id="future" className="hero-section">
      <div className="hero-grid">


        <div className="hero-content">
          <h1 className="hero-title">
            Grow Your Business <br className="hidden-sm" />
            with Our Platform

          </h1>

          <p className="hero-subtitle">
            "Our finance department has experienced significant growth through strategic
            planning and responsible management. Resulting in increased revenue, profitability,
            and financial stability. We're committed to continued growth and success."
          </p>

          <form onSubmit={handleSubmit} className="hero-form">
            <div className="hero-input-container">
              <input
                type="email"
                required
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="hero-input"
              />
              <button
                type="submit"
                className="btn-primary"
              >
                Get started
              </button>
            </div>
          </form>
        </div>

        <div className="hero-mockup-container">

          <div className="card-rewards">
            <div className="rewards-icon-wrapper">
              <svg className="rewards-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
              </svg>
            </div>

            <h4 className="rewards-title">
              Rewards <br />
              from brand <br />
              your love.
            </h4>
          </div>

          <div className="card-revenue">
            <div className="revenue-header">
              <span className="revenue-label">Total Revenue</span>
              <span className="revenue-change">+28.35</span>
            </div>
            <div className="revenue-value">
              $400.933
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
