import React from 'react';
import "./styles/footer.css";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-section contact">
          <h4>Contact Us</h4>
          <p>Hotline: +234 (706) 397-0021</p>
          <p>Support: support@jetride.com</p>
        </div>

        <div className="footer-section social">
          <h4>Follow Us</h4>
          <div className="social-icons">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaLinkedinIn /></a>
          </div>
        </div>

        <div className="footer-section company">
          <h4>Company</h4>
          <a href="#">Privacy Policy </a>
          <a href="#">Terms of Service</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 JetRide . All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
