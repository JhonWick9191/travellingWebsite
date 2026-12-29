import './AboutSection.css';

export default function AboutSection() {
  return (
    <section id="about-us" className="about-section">
      <div className="about-poster">
        <div className="about-content">
          <span className="about-company">Flying India</span>
          <h2 className="about-heading">Redefining Aviation Excellence</h2>
          <p className="about-para">
            Where Aviation Excellence Begins — Building skills, shaping futures,
            and inspiring the next generation of aviation professionals through
            excellence and innovation.
          </p>
          <div className="about-actions">
            <a href="#about-us" className="about-btn about-btn-primary">
              About Us
            </a>
            <a href="#career" className="about-btn about-btn-outline">
              Career
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
