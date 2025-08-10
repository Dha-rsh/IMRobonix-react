import './Footerss.css';
import { Link } from 'react-router-dom';
import '@fortawesome/fontawesome-free/css/all.min.css';

function Footers() {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-section about">
                    <h2 className="footer-title">About Us</h2>
                    <p>
                        We are at the forefront of medical robotics, delivering innovative solutions for precision healing.
                    </p>
                    <div className="social-icons">
                        <a href="https://www.instagram.com/_imrobonix_/" target="_blank" rel="noopener noreferrer">
                            <i className="fab fa-instagram"></i>
                        </a>
                        <a href="https://www.linkedin.com/company/imrobonix/mycompany/" target="_blank" rel="noopener noreferrer">
                            <i className="fab fa-linkedin"></i>
                        </a>
                        <a href="https://x.com/imrobonix" target="_blank" rel="noopener noreferrer">
                            <i className="fab fa-twitter"></i>
                        </a>
                    </div>
                </div>
                <div className="footer-section links">
                    <h2 className="footer-title">Quick Links</h2>
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/Aboutwhoweare">About Us</Link></li>
                        <li><Link to="/Team">Team</Link></li>
                        <li><Link to="/Products">Products</Link></li>
                        <li><Link to="/Gallary">Gallery</Link></li>
                        <li><Link to="/ContactForm">Contact Us</Link></li>
                        <li><Link to="/Achievements">Achievements</Link></li>
                    </ul>
                </div>
                <div className="footer-section contact">
                    <h2 className="footer-title">Contact Us</h2>
                    <ul>
                        <li>Email: info@imrobonix.com</li>
                        <li>Email: admin@imrobonix.com</li>
                        <li>Phone: +91 72000 61904</li>
                        <li>Phone: +91 93449 84440</li>
                        <li>Anna University, Sir C V Raman Science Block 3rd, Campus, Guindy, Chennai, Tamil Nadu 600025</li>
                    </ul>
                </div>
            </div>
            <div className="footer-bottom">
                &copy; 2024 Medical Robotics | All Rights Reserved
            </div>
        </footer>
    );
}

export default Footers;
