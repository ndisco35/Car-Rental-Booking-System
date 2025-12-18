import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../../asset/logo.png";
import "./Navbar.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(prev => !prev);

  // Close menu when link clicked (mobile-friendly)
  const handleLinkClick = () => {
    if (isOpen) setIsOpen(false);
  };

  return (
    <nav className="navbar navbar-expand-lg custom-navbar">
      <div className="container">
        {/* Logo (replace /logo.png with your logo path or component) */}
        <Link to="/" className="navbar-brand d-flex align-items-center">
          <img src= {logo} className="navbar-logo" />
          <span className="brand-text">JetRides</span>
        </Link>

        {/* Toggler (Bootstrap styles used; visibility handled by bootstrap classes) */}
        <button
          className="navbar-toggler"
          type="button"
          aria-controls="mainNavbar"
          aria-expanded={isOpen}
          aria-label="Toggle navigation"
          onClick={toggleMenu}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Collapse: we toggle the "show" class based on isOpen.
            On large screens bootstrap's .navbar-expand-lg ensures this is visible by default */}
        <div
          id="mainNavbar"
          className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}
        >
          <ul className="navbar-nav ms-auto align-items-lg-center">
            <li className="nav-item">
              <Link to="/" className="nav-link" onClick={handleLinkClick}>
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/about" className="nav-link" onClick={handleLinkClick}>
                About
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/services" className="nav-link" onClick={handleLinkClick}>
                Services
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/contact" className="nav-link" onClick={handleLinkClick}>
                Contact
              </Link>
            </li>

            {/* Signup button — put it as nav-item so it sits with menu but styled as a button */}
            <li className="nav-item signup-wrapper">
              <Link
                to="/login"
                className="btn signup-btn"
                onClick={handleLinkClick}
              >
                Sign-In
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
