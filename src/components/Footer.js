import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer id="contact" className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-logo">
              CAFE<span>YOUTH</span>
            </h3>
            <p className="footer-tagline">Where Every Bite Tells a Story</p>
            <div className="social-links">
              <a href="#" className="social-icon">
                📱
              </a>
              <a href="#" className="social-icon">
                📧
              </a>
              <a href="#" className="social-icon">
                🌐
              </a>
              <a href="#" className="social-icon">
                📍
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li>
                <a href="#hero">Home</a>
              </li>
              <li>
                <a href="#about">About Us</a>
              </li>
              <li>
                <a href="#menu">Menu</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Opening Hours</h4>
            <ul>
              <li>Monday - Friday: 10:00 AM - 11:00 PM</li>
              <li>Saturday - Sunday: 9:00 AM - 12:00 AM</li>
              <li>Public Holidays: 10:00 AM - 10:00 PM</li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Us</h4>
            <ul>
              <li>📞 +91 XXX-XXX-XXXX</li>
              <li>📧 info@cafeyouth.com</li>
              <li>📍 Your City, Your Location</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Cafe Youth. All rights reserved.</p>
          <p>Made with ❤️ for food lovers</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
