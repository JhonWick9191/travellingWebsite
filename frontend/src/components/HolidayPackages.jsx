import { useEffect, useState } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import './HolidayPackages.css';

const HOLIDAY_CARDS = [
  {
    title: 'Magical Manali & Solang',
    duration: '5 Nights / 6 Days',
    price: '₹14,999',
    image:
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'Goa Beach & Cruise',
    duration: '4 Nights / 5 Days',
    price: '₹12,499',
    image:
      'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'Kashmir Paradise Tour',
    duration: '6 Nights / 7 Days',
    price: '₹18,999',
    image:
      'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'Kerala Backwaters & Munnar',
    duration: '5 Nights / 6 Days',
    price: '₹16,499',
    image:
      'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'Royal Rajasthan Heritage',
    duration: '6 Nights / 7 Days',
    price: '₹19,999',
    image:
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'Rishikesh & Mussoorie Escape',
    duration: '4 Nights / 5 Days',
    price: '₹11,999',
    image:
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'Andaman Island Hopping',
    duration: '5 Nights / 6 Days',
    price: '₹22,999',
    image:
      'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'Sikkim & Darjeeling Retreat',
    duration: '5 Nights / 6 Days',
    price: '₹17,499',
    image:
      'https://images.unsplash.com/photo-1622308644420-b20142dc993c?auto=format&fit=crop&w=700&q=80',
  },
];

const VISIBLE_COUNT = 4;
const MAX_START_INDEX = HOLIDAY_CARDS.length - VISIBLE_COUNT;

export default function HolidayPackages() {
  const [startIndex, setStartIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStartIndex((prev) => (prev >= MAX_START_INDEX ? 0 : prev + 1));
    }, 4500);

    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setStartIndex((prev) => (prev <= 0 ? MAX_START_INDEX : prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev >= MAX_START_INDEX ? 0 : prev + 1));
  };

  const visibleCards = HOLIDAY_CARDS.slice(
    startIndex,
    startIndex + VISIBLE_COUNT
  );

  return (
    <section id="holiday-packages" className="holiday-section">
      <div className="holiday-header">
        <span className="holiday-subheading">Holidays</span>
        <h2 className="holiday-heading">Explore Holiday Packages</h2>
      </div>

      <div className="holiday-slider-wrap">
        <button
          type="button"
          onClick={handlePrev}
          className="holiday-arrow-btn holiday-arrow-left"
          aria-label="Previous holiday packages"
        >
          <FaChevronLeft />
        </button>

        <div className="holiday-grid">
          {visibleCards.map((card) => (
            <div key={card.title} className="holiday-card">
              <div
                className="holiday-card-img"
                style={{ backgroundImage: `url(${card.image})` }}
              />
              <div className="holiday-card-body">
                <span className="holiday-duration">{card.duration}</span>
                <h3 className="holiday-title">{card.title}</h3>
                <div className="holiday-footer">
                  <span className="holiday-price">
                    From <strong>{card.price}</strong>
                  </span>
                  <a href="#contact" className="holiday-book-btn">
                    Book Now
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={handleNext}
          className="holiday-arrow-btn holiday-arrow-right"
          aria-label="Next holiday packages"
        >
          <FaChevronRight />
        </button>
      </div>
    </section>
  );
}
