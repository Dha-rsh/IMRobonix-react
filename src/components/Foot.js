import React from "react";
import "./Foot.css"; // Import the external CSS file
 // Import icons

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* About Section */}
        <div className="footer-column">
          <h2>About</h2>
          <p>
            We specialize in robotic solutions, bringing innovation to the industry. 
            Our team is dedicated to delivering high-quality technology.
          </p>
          {/* Social Media Icons */}
          <div className="social-cons">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              {/* <FaFacebook /> */}
              <i className="fab fa-facebook"></i>
            </a>
            <a href="https://instagram.com/_imrobonix_" target="_blank" rel="noopener noreferrer">
              {/* <FaInstagram /> */}
              <i className="fab fa-instagram"></i>
            </a>
            <a href="https://linkedin.com/company/imrobonix" target="_blank" rel="noopener noreferrer">
              {/* <FaLinkedin /> */}
              <i className="fab fa-linkedin"></i>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              {/* <FaX /> */}
              <i className="fab fa-x-twitter"></i>
            </a>
          </div>
        </div>

        {/* Links Section */}
        <div className="footer-columns">
          <h2>Links</h2>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="aboutwhoweare">About</a></li>
            <li><a href="team">Team</a></li>
            <li><a href="products">Products</a></li>
            <li><a href="gallary">Gallery</a></li>
            <li><a href="contactForm">Contact</a></li>
            <li><a href="achievements">Achievements</a></li>
          </ul>
        </div>


        {/* <div className="footer-column">
          <h2>Products</h2>
          <ul>
            
            <li><a href="/ProdSurgikot">Surgikot</a></li>
            <li><a href="/Prodcheri">Cheribot</a></li>
          </ul>
        </div> */}

        {/* Contact Section */}
        <div className="footer-column">
          <h2>Contact</h2>
          <p>📞 +91 72000 61904</p>
          <p>📞 +91 93449 84440</p>

          <p>📧 info@imrobonix.com</p>
          <p>📧 admin@imrobonix.com</p>

          <p>📍 Anna University, Sir C V Raman Science Block 3rd, Campus,Guindy, Chennai, Tamil Nadu 600025</p>
          
          
        </div>
      </div>

      {/* Bottom Section */}
      <div className="footer-bottom">
        © {new Date().getFullYear()} Imrobonix Pvt Ltd. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
