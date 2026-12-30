import { useEffect, useState } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import './TrustSection.css';

const TRUST_SLIDES = [
  {
    heading:
      'World Human Rights Protection Commission Certificate For Flying India.',
    image:
      'https://pub-fad5bb8905db40d28f8096005388a2f1.r2.dev/WhatsApp%20Image%202026-03-28%20at%203.32.04%20PM.jpeg',
    content:
      'Private Limited has consistently maintained high standards of care, dignity, and respect towards its passengers and employees. This strong commitment to ethical values and responsible service has played an important role in building its identity in the aviation industry. By focusing on human values along with operational excellence, the organization continues to gain trust and credibility among its stakeholders. In recognition of these efforts, Private Limited was honored in the year 2025 with the prestigious Certificate of Excellence awarded by the World Human Rights Protection Commission (WHRPC). This recognition reflects the airline’s dedication to fairness, respect, and integrity in all areas of its operations. Flying India, as a proud group company, operates under the guidance and strong foundation of Private Limited. This achievement highlights the group’s shared commitment to service quality, social responsibility, and ethical practices. It also shows the common vision and values that drive both organizations towards growth and excellence. This honor not only strengthens the reputation of Private Limited but also adds value to Flying India as part of the group. Together, they continue to move forward as a responsible and forward-thinking aviation group, focused on delivering quality service while maintaining high professional and human standards.',
  },
  {
    heading: 'Bharat Gaurav Ratna Shri Sammaan Award Certificate',
    image:
      'https://starairways.in/assets/images/about-img/bharatratan2.jpg',
    content:
      'Flying India has achieved another significant milestone by being honored with the prestigious Bharat Gaurav Ratna Shri Sammaan Award Certificate. This distinguished recognition is awarded to organizations that have demonstrated exceptional contributions toward national pride, innovation, and excellence across various industries. Private Limited, along with its esteemed group company Flying India, has proudly received this honor. This achievement reflects the collective dedication, operational excellence, and forward-thinking approach that define both organizations. It highlights their continuous efforts to elevate standards within the aviation sector while maintaining a strong commitment to quality and service. This recognition stands as a testament to the shared vision and legacy of Private Limited and Flying India, showcasing their unwavering commitment to innovation, reliability, and excellence. It further reinforces their position as trusted names in the aviation industry, driven by a passion to deliver outstanding experiences and contribute meaningfully to the growth of the sector.',
  },
  {
    heading:
      'Bharat Gaurav Ratna Shri Sammaan Council Certificate For Flying India',
    image:
      'https://pub-fad5bb8905db40d28f8096005388a2f1.r2.dev/WhatsApp%20Image%202026-03-28%20at%203.25.17%20PM.jpeg',
    content:
      'The Bharat Gaurav Ratna Shri Sammaan Council Certificate is recognized as one of the most distinguished honors conferred upon individuals and organizations for their outstanding achievements and meaningful contributions in their respective fields. This recognition serves as a powerful symbol of excellence, dedication, and commitment, encouraging recipients to continue striving for greater impact and success. Such national-level recognition plays a significant role in motivating organizations and individuals who have worked consistently with passion and integrity. Being acknowledged on such a prestigious platform not only enhances credibility but also inspires continued innovation and growth. Namo Airways Private Limited has been honored with the esteemed Bharat Gaurav Ratna Shri Sammaan Council Certificate. This achievement reflects the organization’s strong commitment to quality, operational excellence, and its growing contribution to the aviation sector. Flying India, as a proud subsidiary of Namo Airways Private Limited, continues to grow under its guidance and carries forward the same values and standards. This recognition further strengthens the reputation and legacy of Namo Airways Private Limited as a group committed to delivering high standards across all its ventures. The Bharat Gaurav Ratna Shri Award Council takes pride in being associated with several eminent personalities, including Union Ministers, Members of Parliament, senior IAS and IPS officers, as well as Governors and Chief Ministers. Their association adds immense value and credibility to the recognition process. Furthermore, the Council operates as a non-profit organization registered under the National Capital Territory of Delhi. It is acknowledged by the Government of India’s NITI Aayog and holds membership with the Quality Council of India. The organization also follows internationally recognized quality standards and is ISO 9001:2015 certified, which shows its commitment to maintaining transparency, quality, and trust in its initiatives.',
  },
];

export default function TrustSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) =>
        prev === TRUST_SLIDES.length - 1 ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? TRUST_SLIDES.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === TRUST_SLIDES.length - 1 ? 0 : prev + 1
    );
  };

  const current = TRUST_SLIDES[activeIndex];

  return (
    <section id="why-trust-us" className="trust-section">
      <div className="trust-container">
        <div className="trust-header">
          <span className="trust-subheading">Certifications &amp; Awards</span>
          <h2 className="trust-heading">Why You Trust Us</h2>
        </div>

        <div
          className="trust-slider-card"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.48), rgba(0, 0, 0, 0.48)), url(${current.image})`,
          }}
        >
          <button
            type="button"
            onClick={handlePrev}
            className="trust-arrow-btn trust-arrow-left"
            aria-label="Previous certificate"
          >
            <FaChevronLeft />
          </button>

          <div className="trust-content">
            <h3 className="trust-slide-heading">{current.heading}</h3>
            <p className="trust-slide-text">{current.content}</p>
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="trust-arrow-btn trust-arrow-right"
            aria-label="Next certificate"
          >
            <FaChevronRight />
          </button>
        </div>

        <div className="trust-dots">
          {TRUST_SLIDES.map((slide, idx) => (
            <button
              key={slide.heading}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`trust-dot ${idx === activeIndex ? 'active' : ''}`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
