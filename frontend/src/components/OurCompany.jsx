import './OurCompany.css';

export default function OurCompany() {
  return (
    <section id="our-company" className="company-section">
      <div className="company-container">
        <div className="company-content">
          <span className="company-subheading">Why Choose Us</span>
          <h2 className="company-heading">About Our Company</h2>
          <p className="company-text">
            With over <strong>10+ years of experience</strong> in the aviation
            and travel industry, Flying India is committed to delivering reliable,
            transparent, and world-class services. From flight bookings, private
            charter assistance, and aviation consultancy to curated domestic and
            international tour packages, we handle every journey with precision.
          </p>
          <p className="company-text">
            What makes us genuine and trusted by 800+ happy customers is our
            customer-first approach, honest pricing with zero hidden charges,
            and 24/7 dedicated support across our 5+ branches in India.
          </p>
          <a href="#contact" className="company-btn">
            Know More
          </a>
        </div>

        <div className="company-image-wrap">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRe2A8uTgTSwEpDhjS80UfVDbdDoBmsydt1LQqrtjMZdQ&s=10"
            alt="About Flying India Aviation Services"
            className="company-image"
          />
        </div>
      </div>
    </section>
  );
}
