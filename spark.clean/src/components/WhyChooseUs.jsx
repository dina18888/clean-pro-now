import "./WhyChooseUs.css";



const features = [
  {
    id: 1,
    title: "Experienced Staff",
    description: "Our cleaners are fully trained, background-checked, and professional.",
    icon: "✨"
  },
  {
    id: 2,
    title: "Affordable Pricing",
    description: "Transparent prices with no hidden fees or extra charges.",
    icon: "🏷️"
  },
  {
    id: 3,
    title: "Eco-Friendly Products",
    description: "We use safe and green cleaning solutions for your family and pets.",
    icon: "🌿"
  },
  {
    id: 4,
    title: "100% Satisfaction",
    description: "If you are not satisfied, we will re-clean for free.",
    icon: "🛡️"
  }
];

const WhyChooseUs = () => {
  return (
<section id="why-us" className="why-us">
        <div className="why-us-header">
        <h2>Why Choose CleanPro?</h2>
        <p>We deliver reliable and top-rated cleaning services every time.</p>
      </div>

      <div className="why-us-grid">
        {features.map((item) => (
          <div key={item.id} className="feature-item">
            <div className="feature-icon">{item.icon}</div>
            <div className="feature-text">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;