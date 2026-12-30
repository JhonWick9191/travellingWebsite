import './OurCompany.css';

export default function OurCompany() {
  return (
    <section id="our-company" className="company-section">
      <div className="company-container">
        <div className="company-content">
          <span className="company-subheading">Complete Travel Solutions</span>
          <h2 className="company-heading">
            Your Trusted Partner for Every Journey
          </h2>
          <p className="company-text">
            With over <strong>10+ years of experience</strong> in the aviation
            and travel industry, Flying India is committed to delivering reliable,
            transparent, and world-class services. From domestic and international
            flight bookings, private charter assistance, airport concierge, and
            aviation consultancy to customized holiday and corporate tour packages,
            we handle every journey with precision and care.
          </p>
          <p className="company-text">
            Having successfully completed <strong>600+ tour and travel bookings</strong>,
            our team of <strong>100+ skilled aviation and travel professionals</strong>{' '}
            ensures seamless coordination from takeoff to touchdown. Whether it
            is a family vacation, a business trip, or specialized aviation
            support, we tailor every detail to match your exact requirements.
          </p>
          <p className="company-text">
            What makes us genuine and trusted by <strong>800+ happy customers</strong>{' '}
            is our customer-first approach, honest pricing with zero hidden
            charges, verified travel partners, and 24/7 dedicated assistance
            across our <strong>5+ branches in India</strong>.
          </p>
          <div className="company-links">
            <a href="#about-us" className="company-link">
              About Us
            </a>
            <span className="company-link-sep">•</span>
            <a href="#caution" className="company-link">
              Caution
            </a>
            <span className="company-link-sep">•</span>
            <a href="#contact" className="company-link">
              Contact Us
            </a>
          </div>
          <div className="company-btn-wrap">
            <a href="#contact" className="company-btn">
              Know More
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
