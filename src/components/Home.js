import './Homes.css'

import Surgikot from './Surgikot.mp4';
import Header from './Head.js';
import  { useEffect } from 'react';
import Footer from './Foot.js';
import overview from './overview.png';
import React from 'react';
import Imgrotate from './Imgrotate.js';
import img1 from './Surgikot2.png';
import img2 from './Surgi2.png';
import imgcheri1 from './Cheri1.png';
import imgcheri2 from './Cheribot.png';
// import homepro from './homeproduct.png';

const Home = () => {
        useEffect(() => {
          const handleIntersection = (entries, observer) => {
            entries.forEach(entry => {
              if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                observer.unobserve(entry.target); 
              }
            });
          };
          const observer = new IntersectionObserver(handleIntersection, {
            threshold: 0.1 
          });
          const targets = document.querySelectorAll(
            '.overlay-text, .background-content, .image-box, .cta-section'
          );
          targets.forEach(target => observer.observe(target));
          return () => {
            targets.forEach(target => observer.unobserve(target));
          };
        }, []); 
    return(
        <>
            <Header />           
            <div className="video-container">
                <div className="video">
                    <video width="100%" height="100%" controls={false} autoPlay loop muted>
                    <source src={Surgikot} type="video/mp4" />
                    </video>
                </div>
            <div className="overlay-text"><h1>Robotic functionality in a hand held minimally invasive surgical device</h1></div>
            </div>
            <div className="background-container">
                <div className="background-content">
                    <h1></h1>
                        <h2>Redefine Surgical Innovation with Advanced Robotic Technology</h2>
                        <p>
                        SurgiKot is a lightweight, high-precision handheld smart medical robotic device designed for multifunctional surgical procedures. It features an articulating end gripper and advanced laparoscopic instruments, ensuring accuracy in operations. CheriBot, a smart robotic bionic upper limb, offers high grasping capability, allowing amputees to mimic human hand movements with 15 degrees of freedom. Utilizing camera vision, it adapts to various contours for enhanced control and functionality.
                        </p>
                        <div className="cta-buttons">
                            <a href="/Products" className="btn btn-primary">Explore Products</a>
                            <a href="/ContactForm" className="btn btn-secondary">Get in Touch</a>
                        </div>
                </div>
                <div className="background-content1">
                <img src={overview} alt='overview' />

                </div>
            </div>
            {/*<img src={homepro} alt="Spark5" className="homepro" />*/}
            <div className="homeproduct">
                <h1> Explore Our Products </h1>
            </div>
            <div className="slider-container">
              <div className="image-box" > 
                <div className="surgi">
                  <div className="sur">
                  <React.StrictMode>
                    <Imgrotate image1={img1} image2={img2} />
                  </React.StrictMode>
                  </div>
                  <div className="nsur">
                  <div className="news"><a href="/Prodsurgikot"><h2>Surgikot</h2></a><br/></div>
                  
                  <p>WORLD'S FIRST THUMB - CONTROLLED ROBOTIC SURGICAL DEVICE</p>
                  <h3>
                      A lightweight, high precision hand held smart medical robotic device with multifunctional 
                      surgical procedures, developed using articulating end gripper with high precision and full suite 
                      of advanced laparoscopic instruments.
                  </h3>
                  </div>
                </div>
              </div>
            </div>
            <div className="slider-container">
                <div className="image-box" >     
                    <div className="q"> 
                      <div className="nq">
                        <div className="c"><a href="/Prodcheri"><h1 className="ched">Cheribot</h1></a><br/></div>   
                        <p>AI VISION REPLICATING EXACT HUMAN HAND WITH 15 DEGREES OF FREEDOM</p>
                        <h3>A lightweight, high grasping, smart robotic bionic upper limb, amputee can grab any contour using camera vision replicating exact human hand with 15 degrees of freedom.</h3>
                      </div> 
                      <div className="cheri">
                        <React.StrictMode>
                                <Imgrotate image1={imgcheri1} image2={imgcheri2} />
                        </React.StrictMode>
                      </div>
                    </div>
                </div>            
            </div>
            
            {/* Modern CTA Section */}
            <div className="cta-section">
                <div className="container">
                    <div className="cta-content">
                        <h2>Ready to Transform Your Surgical Experience?</h2>
                        <p>Join the future of medical robotics with our cutting-edge solutions designed for precision, safety, and innovation.</p>
                        <div className="cta-stats">
                            <div className="stat-item">
                                <h3>15+</h3>
                                <p>Years Experience</p>
                            </div>
                            <div className="stat-item">
                                <h3>100+</h3>
                                <p>Successful Surgeries</p>
                            </div>
                            <div className="stat-item">
                                <h3>50+</h3>
                                <p>Happy Clients</p>
                            </div>
                        </div>
                        <div className="cta-buttons">
                            <a href="/ContactForm" className="btn btn-primary">Schedule a Demo</a>
                            <a href="/Aboutwhoweare" className="btn btn-secondary">Learn More</a>
                        </div>
                    </div>
                </div>
            </div>
            
            <Footer />
        </>
    );
}
export default Home;
