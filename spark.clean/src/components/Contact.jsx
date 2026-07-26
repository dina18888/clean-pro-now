
import { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "Home Cleaning",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you, ${formData.name}! Your request for ${formData.service} has been received.`);
  };

  return (
<section id="contact" className="contact">
        <div className="contact-header">
        <h2>Book Your Service</h2>
        <p>Get in touch with us today for a free quote or booking.</p>
      </div>

      <div className="contact-container">
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              placeholder="Your Full Name"
              required
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Your Email Address"
              required
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Service Needed</label>
            <select name="service" value={formData.service} onChange={handleChange}>
              <option value="Home Cleaning">Home Cleaning</option>
              <option value="Office Cleaning">Office Cleaning</option>
              <option value="Carpet & Sofa Cleaning">Carpet & Sofa Cleaning</option>
              <option value="Window Cleaning">Window Cleaning</option>
            </select>
          </div>

          <div className="form-group">
            <label>Message</label>
            <textarea
              name="message"
              rows="4"
              placeholder="Tell us about your requirements..."
              value={formData.message}
              onChange={handleChange}
            ></textarea>
          </div>

          <button type="submit" className="btn btn-primary btn-submit">
            Send Request
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;