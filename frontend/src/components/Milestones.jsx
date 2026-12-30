import { useEffect, useRef, useState } from 'react';
import './Milestones.css';

const MILESTONES = [
  { target: 10, suffix: '+', label: 'Years of Experience' },
  { target: 600, suffix: '+', label: 'Tour & Traveling Bookings' },
  { target: 800, suffix: '+', label: 'Happy Customers' },
  { target: 100, suffix: '+', label: 'Total Employees' },
  { target: 5, suffix: '+', label: 'Total Branches Across India' },
];

export default function Milestones() {
  const sectionRef = useRef(null);
  const [counts, setCounts] = useState(MILESTONES.map(() => 0));
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasAnimated]);

  useEffect(() => {
    if (!hasAnimated) return;

    const duration = 2800;
    const startTime = performance.now();
    let frameId;

    const animate = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setCounts(
        MILESTONES.map((item) => Math.floor(eased * item.target))
      );

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      } else {
        setCounts(MILESTONES.map((item) => item.target));
      }
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [hasAnimated]);

  return (
    <section ref={sectionRef} className="milestones-section">
      <svg
        className="milestones-bg-shape"
        viewBox="0 0 320 220"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M60 -20 C110 40, 180 10, 210 70 C240 130, 140 150, 190 190 C230 220, 290 180, 330 140"
          stroke="rgba(111, 5, 31, 0.06)"
          strokeWidth="36"
          strokeLinecap="round"
        />
      </svg>

      <div className="milestones-container">
        <div className="milestones-header">
          <span className="milestones-tag">Our Milestones</span>
          <h2 className="milestones-heading">
            We are here to transform your journeys into seamless and memorable
            travel experiences.
          </h2>
          <p className="milestones-subheading">
            Trusted across India for excellence in aviation, curated tours, and
            dedicated customer care.
          </p>
        </div>

        <div className="milestones-grid">
          {MILESTONES.map((item, index) => (
            <div key={item.label} className="milestone-item">
              <div className="milestone-number">
                {counts[index]}
                {item.suffix}
              </div>
              <p className="milestone-label">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
