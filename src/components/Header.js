import './Headers.css'
import { FaBars } from "react-icons/fa";
import { Link } from 'react-router-dom';
import Logo from './Logo.png';
import '@fortawesome/fontawesome-free/css/all.min.css';
import React, { useState, useEffect } from 'react';
function Header() {
    const [showStickyHeader, setShowStickyHeader] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    
    const handleScroll = () => {
        const scrollThreshold = 100; 
        if (window.scrollY > scrollThreshold) {
            setShowStickyHeader(true);
        } else {
            setShowStickyHeader(false);
        }
    };
    const[isOpen, setIsOpen] = useState(false);
    const toggleMenu = () => {
        setIsOpen(!isOpen)
    };
    useEffect(() => {
        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <>
        <header className="navbar">
        
        {/* <div className='menusitem'> */}
            <img src={Logo} alt="Logo" className="logo"  onClick={(e)=>{window.location.href="/"}}/>
            <div className='menusitem'>
            <div className={isOpen ? "menu active" : "menu"} >
               
                {/* <Link to ='/' classname="active">Home</Link> */}
                <Link to ='/'>Home</Link>
                <Link to='/Aboutwhoweare'>About</Link>
                <div className="dd">
                <Link to='/Products'>Products <span className="arrow">&#9660;</span></Link>
                <div className="ddc">
                <Link to="/Prodsurgikot">Surgikot</Link>
                <Link to="/Prodcheri">Cheribot</Link>
                </div>
                </div>
                <Link to='/Team'>Team</Link>
                <Link to='/Achievements'>Achievements</Link>
                <Link to='/Gallary'>Gallery</Link>
                <Link to='/ContactForm'>Contact</Link>
                
            </div>   
            
            </div>
        
            
            <div className="soicon">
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

            <div className='icon' onClick={toggleMenu}>
                    
                <FaBars />
                    
            </div>
            
            </div>     
            </div>   




            
    
         </header> 
        

            {/* <section>
                <div className="Hsec-container">
                    <div className="Hsec-content">

                    </div>
                </div>
            </section> */}
        
    </>
    );
}
export default Header;


