import "./Services.css";


const servicesData = [
  {
    id: 1,
    title: "Home Cleaning",
    description: "Deep and regular cleaning for houses and apartments to keep your living space spotless.",
    icon: "🧹"
  },
  {
    id: 2,
    title: "Office Cleaning",
    description: "Professional cleaning tailored for workspaces, keeping your office clean and productive.",
    icon: "🏢"
  },
  {
    id: 3,
    title: "Carpet & Sofa Cleaning",
    description: "Specialized steam cleaning to remove deep stains and allergens from furniture.",
    icon: "🛋️"
  },
  {
    id: 4,
    title: "Window Cleaning",
    description: "Crystal clear window washing services for residential and commercial buildings.",
    icon: "🪟"
  }
];

const Services = () => {
  return (
<section id="services" className="services">
        <div className="services-header">
        <h2>Our Services</h2>
        <p>High-quality cleaning solutions tailored to your needs.</p>
      </div>

      <div className="services-grid">
        {servicesData.map((service) => (
          <div key={service.id} className="service-card">
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;