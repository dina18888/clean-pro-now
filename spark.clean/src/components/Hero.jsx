import "./Hero.css";

const Hero = () => {
  return (
      <section id="hero" className="hero">  
          <div className="hero-content">
        <h1>Professional Cleaning Services for Your Home & Office</h1>
        <p>
          We make your space spotless, healthy, and fresh so you can focus on what matters most.
        </p>
        <div className="hero-buttons">
          <button className="btn btn-primary">Book a Cleaning</button>
          <button className="btn btn-secondary">Our Services</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;