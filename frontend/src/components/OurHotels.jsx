import './OurHotels.css';

const INDIAN_HOTELS = [
  {
    name: 'Goa Resorts',
    tours: '12 hotels | Beachfront',
    guests: '340 guests stayed',
    image:
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Kerala Backwater Stays',
    tours: '15 hotels | Luxury',
    guests: '280 guests stayed',
    image:
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Kashmir Houseboats',
    tours: '20 stays | Dal Lake',
    guests: '450 guests stayed',
    image:
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Himachal Mountain Hotels',
    tours: '22 hotels | Valley View',
    guests: '390 guests stayed',
    image:
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Uttarakhand Retreats',
    tours: '18 hotels | Riverside',
    guests: '310 guests stayed',
    image:
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Jaipur Heritage Palaces',
    tours: '14 hotels | Royal Stay',
    guests: '420 guests stayed',
    image:
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Udaipur Lakefront',
    tours: '16 hotels | Lake View',
    guests: '370 guests stayed',
    image:
      'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Varanasi Boutique Stays',
    tours: '19 hotels | Ghat View',
    guests: '295 guests stayed',
    image:
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=700&q=80',
  },
];

export default function OurHotels() {
  return (
    <section id="our-hotels" className="hotels-section">
      <div className="hotels-header">
        <span className="hotels-subheading">Comfortable Stays</span>
        <h2 className="hotels-heading">Our Hotels</h2>
      </div>

      <div className="hotels-layout">
        <div className="hotels-grid">
          {INDIAN_HOTELS.map((hotel) => (
            <div
              key={hotel.name}
              className="hotel-card"
              style={{ backgroundImage: `url(${hotel.image})` }}
            >
              <div className="hotel-card-overlay">
                <h3 className="hotel-name">{hotel.name}</h3>
                <div className="hotel-info-box">
                  <p className="hotel-info-line">{hotel.tours}</p>
                  <p className="hotel-info-line">{hotel.guests}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          className="hotels-promo-card"
          style={{
            backgroundImage:
              "linear-gradient(rgba(15, 23, 42, 0.52), rgba(15, 23, 42, 0.6)), url('https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80')",
          }}
        >
          <span className="hotel-promo-brand">Flying India</span>
          <div className="hotel-promo-center">
            <p className="hotel-promo-offer">UP TO 25% OFF ON STAYS</p>
            <h3 className="hotel-promo-title">LUXURY HOTELS FOR</h3>
            <span className="hotel-promo-script">your perfect getaway</span>
          </div>
          <a href="#contact" className="hotel-promo-btn">
            Book Now
          </a>
        </div>
      </div>
    </section>
  );
}
