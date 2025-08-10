import Header from './Head.js';
import Footer from './Foot.js';
import Cheribot from './Cheri3.png';
import cfeature from './Cfeature.png';
import React from 'react';
import  { useEffect } from 'react';
import './Prodcheris.css';
import eco from './eco.png';

import social from './social.png';
import environ from './environ.png';
/*function Prodcheri() {*/

const Prodcheri = () => {
        useEffect(() => {
          // Function to handle the intersection of elements
          const handleIntersection = (entries, observer) => {
            entries.forEach(entry => {
              if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                observer.unobserve(entry.target); // Stop observing after animation
              }
            });
          };
      
          // Create Intersection Observer instance
          const observer = new IntersectionObserver(handleIntersection, {
            threshold: 0.1 // Adjust if needed
          });
      
          // Target elements to observe
          const targets = document.querySelectorAll(
            '.content-cheri, .cfeature-content, .cbest-content , .cimpact-content'
          );
          targets.forEach(target => observer.observe(target));
      
          // Cleanup function
          return () => {
            targets.forEach(target => observer.unobserve(target));
          };
        }, []); // Runs once after initial render
      
    return(
        <>
        <Header />
        <div className="chemob">

        </div>
        <div className="cheri-container">
            <div className="cheri-content">
                <img src={Cheribot} alt="Cheribot" className="Cheribot" />
                
                
            
            </div>
            <div className="container-cheri">
                <div className ="content-cheri">
                    <h1> CHERI-BOT</h1><br/> 
                    <h2>India’s First AI Vision enabled Bionic Upper limb</h2>
                    <p>A lightweight, high grasping, smart robotic bionic upper limb, amputee can grab any contour using camera vision replicating the exact human hand with 15 degrees of freedom.</p>
                    

                </div>
            </div>
            <div className="cfeature-container">
                <div className="cfeature-content">
                    <h1>Features of CheriBot</h1>
                    <div className="one"><p>AI Vision</p><span /></div>
                    <div className="two"><p>Agility Upto 10 kgs</p><span /></div>
                    <div className="three"><p>Image Processing</p><span /></div>
                    <div className="four"><p>Health Monitoring</p><span /></div>
                    <div className="five"><p>Affordable Cost</p><span /></div>
                </div>
                <div className="cfeature-image">
                    <img src={cfeature} alt="Feature" className="cfeature" />
                </div>
            </div>
            <div className="cbest-container">
            
                <div className="cbest-content">
                <h1>Best Works Of Cheribot</h1>
                    <div className="one">
                        <h1>AI Vision Camera</h1>
                        
                        <p>AI is used in vision cameras to expedite the image analyzing process. It enables vision cameras to understand acceptable variations in the shape and texture of an image. It basically helps in making a bionic arm perform like a human hand.</p>
                    </div>
                    <div className="two">
                        <h1>Image processing and video analyst hand</h1>
                        <p>Image processing is done which mainly concentrates on uncovering and revealing internal structures which are hidden by the skin and bones. Video analyst technique is used to elevate the performance of the bionic upper limb.</p>
                    </div>
                    <div className="three">
                        <h1>Grasping</h1>
                        <p>The Aritificial Intelligence enabled bionic upper
                                limb clearly differentiates the various structures. 
                                It works completely based on the AI mechanism of image
                                processing which makes it possible to have a higher grasping power.</p>
                    </div>
                    <div className="four">
                        <h1>Touchpad Control</h1>
                        <p>A touchpad or trackpad is a pointing device featuring a tactile sensor, a specialized surface that can translate the motion and position of a user's fingers to control the bionic upper limb. A tap on the touchpad allows the user to control the speed of the bionic hand.</p>
                    </div>

                </div>
            </div>
            
            <div className="cimpact-container">
                <div className="cimpact-content">
                    <h1>Impacts Of Cheribot</h1>
                    
                    <div className="one">
                        <img src={eco} alt="eco" width="50px" height="50px" />
                        <h1>Economic</h1>
                        <ul><p>Affordable price</p></ul>  
                        <ul><p>Available for all the patients who are deficient.</p></ul>  
                        <ul><p>Efficient to all the patients and hence helps them effectively.</p></ul>
                    </div>
                    <div className="two">
                        <img src={social} alt="social" width="50px" height="50px" />
                        <h1>Social</h1>
                        <ul><p>Advanced procedure for health monitoring.</p></ul>
                        <ul><p>Making individual lives at affordable cost.</p></ul>
                        <ul><p>Improved lifestyle with improved technology.</p></ul>
                    </div>
                    <div className="one">
                        <img src={environ} alt="environ" width="50px" height="50px" />
                        <h1>Environmental</h1>
                        <ul><p>Safe to environment.</p></ul>
                        <ul><p>High patient care.</p></ul>
                        <ul><p>Highly Precised medication.</p></ul>
                    </div>
                    
                </div>
            </div>
                
            


        </div>
        
        
        <Footer />
        </>

    );
}
export default Prodcheri;