import "./Testimonials.css";



const reviews = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Homeowner",
    comment: "CleanPro did an amazing job with my deep house cleaning! Everything is spotless and smells fresh.",
    rating: "⭐⭐⭐⭐⭐"
  },
  {
    id: 2,
    name: "Michael Brown",
    role: "Office Manager",
    comment: "We hired CleanPro for our commercial office space. Very professional, punctual, and thorough.",
    rating: "⭐⭐⭐⭐⭐"
  },
  {
    id: 3,
    name: "Emily Davis",
    role: "Apartment Resident",
    comment: "Fantastic sofa and carpet cleaning! Stains that I thought were permanent are completely gone.",
    rating: "⭐⭐⭐⭐⭐"
  }
];

const Testimonials = () => {
  return (
<section id="testimonials" className="testimonials">
        <div className="testimonials-header">
        <h2>What Our Clients Say</h2>
        <p>Real feedback from our satisfied customers.</p>
      </div>

      <div className="testimonials-grid">
        {reviews.map((item) => (
          <div key={item.id} className="testimonial-card">
            <div className="rating">{item.rating}</div>
            <p className="comment">"{item.comment}"</p>
            <div className="client-info">
              <h4>{item.name}</h4>
              <span>{item.role}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;