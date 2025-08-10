import React, { useState, useEffect } from "react";
import { FaBars } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";
import "./Head.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import logo from "./Logo.png";

function Head() {
  const [isSticky, setIsSticky] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Handle sticky header on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Toggle mobile menu
  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <header className={`navbar ${isSticky ? "sticky" : ""}`}>
      {/* Logo */}
      <img
        src={logo}
        alt="Logo"
        className="logo"
        onClick={() => (window.location.href = "/")}
      />

      {/* Navigation Menu */}
      <nav className={`menu ${menuOpen ? "active" : ""}`}>
        <Link to="/" className={location.pathname === "/" ? "active" : ""}>
          Home
        </Link>
        <Link to="/Aboutwhoweare" className={location.pathname === "/Aboutwhoweare" ? "active" : ""}>
          About
        </Link>

        {/* Dropdown Menu */}
        <div className="dropdown">
          <Link to="/Products" className={location.pathname === "/Products" ? "active" : ""}>
            Products <span className="arrow">&#9660;</span>
          </Link>
          <div className="dropdown-content">
            <Link to="/Prodsurgikot" className={location.pathname === "/Prodsurgikot" ? "active" : ""}>
              Surgikot
            </Link>
            <Link to="/Prodcheri" className={location.pathname === "/Prodcheri" ? "active" : ""}>
              Cheribot
            </Link>
          </div>
        </div>

        <Link to="/Team" className={location.pathname === "/Team" ? "active" : ""}>
          Team
        </Link>
        <Link to="/Achievements" className={location.pathname === "/Achievements" ? "active" : ""}>
          Achievements
        </Link>
        <Link to="/Gallary" className={location.pathname === "/Gallary" ? "active" : ""}>
          Gallery
        </Link>
        <Link to="/ContactForm" className={location.pathname === "/ContactForm" ? "active" : ""}>
          Contact
        </Link>
      </nav>

      {/* Social Icons & Mobile Menu Toggle */}
      <div className="header-right">
        {/* <div className="social-icons">
          <a
            href="https://www.instagram.com/_imrobonix_/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fab fa-instagram"></i>
          </a>
          <a
            href="https://www.linkedin.com/company/imrobonix/mycompany/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fab fa-linkedin"></i>
          </a>
          <a
            href="https://x.com/imrobonix"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fab fa-twitter"></i>
          </a>
        </div> */}

        {/* Mobile Menu Toggle */}
        <div className="menu-toggle" onClick={toggleMenu}>
          <FaBars />
        </div>
      </div>
    </header>
  );
}

export default Head;
