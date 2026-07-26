const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-info">
          <h3>CleanPro</h3>
          <p>Professional cleaning services making your home and office spotless.</p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li>Home</li>
            <li>Services</li>
            <li>Why Choose Us</li>
            <li>Contact</li>
          </ul>
        </div>

        <div className="footer-contact">
          <h4>Contact Us</h4>
          <p>📍 123 Clean Street, City</p>
          <p>📞 +1 234 567 890</p>
          <p>✉️ info@cleanpro.com</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} CleanPro. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;