import "./blog.css";
import heroImg from "../assets/hero.jpg";

function Blog() {
  return (
    <section id="blog" className="testimonial-section">
      <div className="says">
        <div className="header-box">
          <h2>What others are saying about Us</h2>
          <p>Join our hundreds of companies embracing strategic finance with Zenly</p>
          <div className="stars">⭐⭐⭐⭐⭐</div>
          <span className="subtext">Review from Trustpilot</span>
        </div>

        <div className="slider-track">
          <div className="testimonial-card">
            <img src={heroImg} className="heroimg" alt="Description" />
            <div className="card-content">
              <h3>Stripe</h3>
              <p>"Simple, seamless processing Payroll reduces the number of third parties we work with."</p>
              <h4>Anton de Swardt</h4>
              <div className="card-stars">⭐⭐⭐⭐⭐</div>
            </div>
            <button className="next-btn">👉</button>
          </div>

          <div className="testimonial-card">
            <img src={heroImg} className="heroimg" alt="Description" />
            <div className="card-content">
              <h3>Stripe</h3>
              <p>"Simple, seamless processing Payroll reduces the number of third parties we work with."</p>
              <h4>Anton de Swardt</h4>
              <div className="card-stars">⭐⭐⭐⭐⭐</div>
            </div>
            <button className="next-btn">→</button>
          </div>

          <div className="testimonial-card">
            <img src={heroImg} className="heroimg" alt="Description" />
            <div className="card-content">
              <h3>Stripe</h3>
              <p>"Simple, seamless processing Payroll reduces the number of third parties we work with."</p>
              <h4>Anton de Swardt</h4>
              <div className="card-stars">⭐⭐⭐⭐⭐</div>
            </div>
            <button className="next-btn">👉</button>
          </div>


        </div>
      </div>
    </section>
  );
}

export default Blog;
