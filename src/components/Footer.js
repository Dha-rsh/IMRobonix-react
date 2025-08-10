import './Footers.css';
import { Link } from 'react-router-dom';
import '@fortawesome/fontawesome-free/css/all.min.css';
function Footer() {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-section about">
                    <div className="fhead">
                    <h2>About Us</h2>
                    </div>
                    <p>
                        We are at the forefront of medical robotics, delivering innovative solutions for precision healing.
                    </p>
                    <div className="social-ficons">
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
                <div className="flink">
                    <h2>Quick Links</h2>
                    <ul>
                    <li><Link to='/'><a href="/Home">Home</a></Link></li>
                    <li><Link to='/Aboutwhoweare'><a href="/Aboutwhoweare">About Us</a></Link></li>  
                        <li><Link to='/Team'><a href="/Team">Team</a></Link></li>
                        <li><Link to='/Products'><a href="/Products">Products</a></Link></li>
                        <li><Link to='/Gallary'><a href="/Gallary">Gallary</a></Link></li>
                        <li><Link to='/ContactForm'><a href="/ContactForm">Contact Us</a></Link></li>
                        <li><Link to='/Achievements'><a href="/Achievements">Achievements</a></Link></li>
                    </ul>
                </div>
                </div>
                <div className="footer-section contact">
                    <div className="fcont">
                    <h2>Contact Us</h2>
                    <ul>
                    <li>Email: info@imrobonix.com</li>
                    <li>Email: admin@imrobonix.com</li>
                    
                    <li>Phone: +91 72000 61904</li>
                    <li>Phone: +91 93449 84440</li>
                    
                    <li>Anna University, Sir C V Raman Science Block 3rd, Campus, Guindy, Chennai, Tamil Nadu 600025</li>
                    </ul>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                &copy; 2024 Medical Robotics | All Rights Reserved
            </div>
        </footer>
    );
}
export default Footer;

