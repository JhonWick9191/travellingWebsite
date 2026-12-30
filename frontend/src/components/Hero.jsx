import { useRef, useState } from 'react';
import './Hero.css';

export default function Hero() {
  const [tripType, setTripType] = useState('One Way');
  const [fromCity, setFromCity] = useState('');
  const [toCity, setToCity] = useState('');
  const [departureDate, setDepartureDate] = useState(
    () => new Date().toISOString().split('T')[0]
  );
  const [returnDate, setReturnDate] = useState('');
  const [travellers, setTravellers] = useState(1);
  const [travelClass, setTravelClass] = useState('Economy');
  const depDateRef = useRef(null);
  const retDateRef = useRef(null);

  const openDatePicker = (ref) => {
    if (ref.current) {
      if (typeof ref.current.showPicker === 'function') {
        ref.current.showPicker();
      } else {
        ref.current.focus();
        ref.current.click();
      }
    }
  };

  const handleSwap = () => {
    setFromCity(toCity);
    setToCity(fromCity);
  };

  const formatDateDisplay = (dateStr) => {
    if (!dateStr) return null;
    const date = new Date(`${dateStr}T00:00:00`);
    const day = date.getDate();
    const month = date.toLocaleString('en-US', { month: 'short' });
    const year = date.getFullYear();
    const weekday = date.toLocaleString('en-US', { weekday: 'long' });
    return { day, monthYear: `${month}'${year}`, weekday };
  };

  const depFormatted = formatDateDisplay(departureDate);
  const retFormatted = formatDateDisplay(returnDate);

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <section id="home" className="hero-banner">
      <video
        className="hero-bg-video"
        src="https://www.pexels.com/download/video/16058046/"
        autoPlay
        loop
        muted
        playsInline
      />
      <div className="hero-overlay">
        <div className="flight-search-container">
          {/* Top Bar: Trip Type Tabs + Search Lowest Price */}
          <div className="search-top-bar">
            <div className="trip-tabs" role="tablist" aria-label="Trip type">
              {['One Way', 'Round Trip', 'Multicity'].map((type) => (
                <button
                  key={type}
                  type="button"
                  role="tab"
                  aria-selected={tripType === type}
                  className={`trip-tab ${tripType === type ? 'active' : ''}`}
                  onClick={() => setTripType(type)}
                >
                  {type}
                </button>
              ))}
            </div>
            <span className="lowest-price-text">Search Lowest Price</span>
          </div>

          {/* Main Search Form Card */}
          <form className="flight-search-card" onSubmit={handleSubmit}>
            {/* FROM */}
            <div className="search-field from-field">
              <span className="field-label">FROM</span>
              <input
                type="text"
                className="field-city-input"
                placeholder="From"
                value={fromCity}
                onChange={(e) => setFromCity(e.target.value)}
                aria-label="From city"
              />

              <button
                type="button"
                className="swap-btn"
                onClick={handleSwap}
                aria-label="Swap origin and destination"
              >
                ⇄
              </button>
            </div>

            {/* TO */}
            <div className="search-field to-field">
              <span className="field-label">TO</span>
              <input
                type="text"
                className="field-city-input"
                placeholder="To"
                value={toCity}
                onChange={(e) => setToCity(e.target.value)}
                aria-label="To city"
              />
            </div>

            {/* DEPARTURE DATE */}
            <div
              className="search-field date-field"
              onClick={() => openDatePicker(depDateRef)}
            >
              <span className="field-label">DEPARTURE DATE</span>
              <div className="date-display-row">
                {depFormatted && (
                  <div className="date-value">
                    <span className="date-day">{depFormatted.day}</span>
                    <span className="date-month-year">{depFormatted.monthYear}</span>
                  </div>
                )}
                <span className="calendar-icon" aria-hidden="true">📅</span>
              </div>
              <span className="field-subtext">{depFormatted?.weekday}</span>
              <input
                ref={depDateRef}
                type="date"
                className="hidden-date-input"
                value={departureDate}
                onChange={(e) => setDepartureDate(e.target.value)}
                aria-label="Departure date"
              />
            </div>

            {/* RETURN DATE */}
            <div
              className="search-field date-field"
              onClick={() => openDatePicker(retDateRef)}
            >
              <span className="field-label">RETURN DATE</span>
              <div className="date-display-row">
                {retFormatted ? (
                  <div className="date-value">
                    <span className="date-day">{retFormatted.day}</span>
                    <span className="date-month-year">{retFormatted.monthYear}</span>
                  </div>
                ) : (
                  <span className="return-placeholder">
                    Book a round trip to save more
                  </span>
                )}
                <span className="calendar-icon" aria-hidden="true">📅</span>
              </div>
              {retFormatted && (
                <span className="field-subtext">{retFormatted.weekday}</span>
              )}
              <input
                ref={retDateRef}
                type="date"
                className="hidden-date-input"
                value={returnDate}
                onChange={(e) => {
                  setReturnDate(e.target.value);
                  if (e.target.value && tripType === 'One Way') {
                    setTripType('Round Trip');
                  }
                }}
                aria-label="Return date"
              />
            </div>

            {/* TRAVELLER AND CLASS */}
            <div className="search-field traveller-field">
              <span className="field-label">TRAVELLER AND CLASS</span>
              <div className="traveller-row">
                <select
                  className="traveller-select"
                  value={travellers}
                  onChange={(e) => setTravellers(Number(e.target.value))}
                  aria-label="Number of travellers"
                >
                  {[1, 2, 3, 4, 5, 6].map((num) => (
                    <option key={num} value={num}>
                      {num} Traveller(s)
                    </option>
                  ))}
                </select>
              </div>
              <select
                className="class-select"
                value={travelClass}
                onChange={(e) => setTravelClass(e.target.value)}
                aria-label="Travel class"
              >
                <option value="Economy">Economy</option>
                <option value="Premium Economy">Premium Economy</option>
                <option value="Business">Business</option>
                <option value="First Class">First Class</option>
              </select>
            </div>

            {/* SEARCH BUTTON */}
            <button type="submit" className="search-submit-btn">
              SEARCH
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
