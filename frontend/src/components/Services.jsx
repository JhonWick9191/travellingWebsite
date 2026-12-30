import './Services.css';

const SERVICES = [
  {
    title: 'Flight Booking',
    image:
      'https://plus.unsplash.com/premium_photo-1679830513873-5f9163fcc04a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  },
  {
    title: 'Hotel Booking',
    image:
      'https://images.unsplash.com/photo-1775152928511-a18ed5197827?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  },
  {
    title: 'Package Booking',
    image:
      'https://images.unsplash.com/photo-1639598003276-8a70fcaaad6c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  },
  {
    title: 'Traveling',
    image:
      'https://images.unsplash.com/photo-1504150558240-0b4fd8946624?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  },
];

export default function Services() {
  return (
    <section id="services" className="services-section">
      <span className="services-subheading">Our Services</span>
      <h2 className="services-heading">What we provides</h2>
      <div className="services-grid">
        {SERVICES.map((service) => (
          <div
            key={service.title}
            className="service-card"
            style={{ backgroundImage: `url(${service.image})` }}
          >
            <div className="service-card-overlay">
              <h3 className="service-title">{service.title}</h3>
              <button type="button" className="service-book-btn">
                Explore Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
