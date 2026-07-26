import './Navbar.css'
const Navbar = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="navbar">
      <div className="logo" onClick={() => scrollToSection("hero")}>
        CleanPro
      </div>

      <ul className="nav-links">
        <li onClick={() => scrollToSection("hero")}>Home</li>
        <li onClick={() => scrollToSection("services")}>Services</li>
        <li onClick={() => scrollToSection("why-us")}>Why Us</li>
        <li onClick={() => scrollToSection("testimonials")}>Testimonials</li>
        <li onClick={() => scrollToSection("contact")}>Contact</li>
      </ul>

      <button className="btn" onClick={() => scrollToSection("contact")}>
        Book Now
      </button>
    </nav>
  );
};

export default Navbar;