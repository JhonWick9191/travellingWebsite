import './OurPackages.css';

const INDIAN_PACKAGES = [
  {
    name: 'Goa',
    tours: '10 tours | 10 departures',
    guests: '290 guests travelled',
    image:
      'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Kerala',
    tours: '18 tours | 12 departures',
    guests: '360 guests travelled',
    image:
      'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Jammu And Kashmir',
    tours: '30 tours | 20 departures',
    guests: '520 guests travelled',
    image:
      'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Himachal Pradesh',
    tours: '25 tours | 15 departures',
    guests: '410 guests travelled',
    image:
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Uttarakhand',
    tours: '40 tours | 28 departures',
    guests: '650 guests travelled',
    image:
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Andaman',
    tours: '14 tours | 10 departures',
    guests: '210 guests travelled',
    image:
      'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Sikkim',
    tours: '20 tours | 14 departures',
    guests: '310 guests travelled',
    image:
      'https://images.unsplash.com/photo-1622308644420-b20142dc993c?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Banaras',
    tours: '24 tours | 22 departures',
    guests: '480 guests travelled',
    image:
      'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=700&q=80',
  },
];

export default function OurPackages() {
  return (
    <section id="our-packages" className="packages-section">
      <div className="packages-header">
        <span className="packages-subheading">Explore India</span>
        <h2 className="packages-heading">Our Packages</h2>
      </div>

      <div className="packages-layout">
        <div
          className="packages-promo-card"
          style={{
            backgroundImage:
              "linear-gradient(rgba(15, 23, 42, 0.52), rgba(15, 23, 42, 0.6)), url('https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&w=800&q=80')",
          }}
        >
          <span className="promo-brand">Flying India</span>
          <div className="promo-center">
            <p className="promo-offer">GET 30% OFF DISCOUNT</p>
            <h3 className="promo-title">CAMPERVAN TRIP WITH</h3>
            <span className="promo-script">your special one</span>
          </div>
          <a href="#contact" className="promo-btn">
            Book Now
          </a>
        </div>

        <div className="packages-grid">
          {INDIAN_PACKAGES.map((pkg) => (
            <div
              key={pkg.name}
              className="package-card"
              style={{ backgroundImage: `url(${pkg.image})` }}
            >
              <div className="package-card-overlay">
                <h3 className="package-name">{pkg.name}</h3>
                <div className="package-info-box">
                  <p className="package-info-line">{pkg.tours}</p>
                  <p className="package-info-line">{pkg.guests}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
