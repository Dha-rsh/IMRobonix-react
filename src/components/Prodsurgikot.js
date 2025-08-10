import feature from './Surgikot2.png';
import  { useEffect } from 'react';
import Header from './Head.js';
import Footer from './Foot.js';
// import Surgikot3 from './Surgikot2.png';
import './Prodsurgikots.css';
import eco from './eco.png';
import social from './social.png';
import environ from './environ.png';

/*function Prodsurgikot() {*/
const Prodsurgikot = () => {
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
            '.cont, .feature-content, .best-content ,.impact-content'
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

        <div className="prodcheribody">
        <div className="Container-surgi">
            <div className="content-surgi">
                <img src={feature} alt="Surgikot3" className="Surgikot3" />
                <div className="oversur"><h1>SURGIKOT</h1></div>
            
                <div className ="cont">
                    <h1>Evolution of SURGI-KOT</h1><br/> 
                    <h2>Surgi-kot - India’s First High Precision robotic Hand- held medical device</h2>
                    <p>Dr. Palani, a famous surgeon from Tamil Nadu, India drew to our attention a real-world problem that served as the fuel to our innovation. He learned that the current minimally invasive surgical device, both manual and Robotic system ,is rather difficult to use and operate. He presented all the practical difficulties to the company's founder, Mr. Iyyappan.</p>
                    <p>After the rigorous analysis and detailed discussion with the experts, Mr. Iyyappan along with his team was able to create and produce a multipurpose, high-precision, bio-medical device. A team constituting people across the Globe were handpicked to address the aforementioned problem after assessing the technical difficulties in a manually controllable MIS tool and high cost robotic systems. Our product aims to be the first robotic surgical tool controlled by the thumb that has characteristics similar to the human hand.</p>

                </div>
                
                <div className="feature-container">
                    <div className="feature-content">
                        <h1>Features of Surgikot</h1>
                        <div className="one"><p>High Precision</p><span /></div>
                        <div className="two"><p>Joystick Control</p><span /></div>
                        <div className="three"><p>Minimizing Human Hand</p><span /></div>
                        <div className="four"><p>Smart Surgery Procedure</p><span /></div>
                        <div className="five"><p>Gripper Position Locking System</p><span /></div>
                    </div>
                    <div className="feature-image">
                        <img src={feature} alt="Feature" className="feature" />
                    </div>
                </div>
                
                <div className="best-container">
                
                    <div className="best-content">
                    <h1>Best Works Of Surgikot</h1>
                        <div className="one">
                            <h1>Mimicking Human Hand</h1>
                            <p>Has pneumatic gestures that allow gripping and manipulation of objects to intimate human hand.</p>
                        </div>
                        <div className="two">
                            <h1>High precision</h1>
                            <p>This Instrument has 0.80 mm degree of accuracy with the ease of functionality for the doctors</p>
                        </div>
                        <div className="three">
                            <h1>Smart surgery procedure</h1>
                            <p>Robots are used in surgeries in a novel way which is popularly known as “Smart Surgery”.</p>
                        </div>
                        <div className="four">
                            <h1>High flexibility gripper</h1>
                            <p>When Compared to humans Surgi-kot’s gripping ability is highly flexible.</p>
                        </div>

                    </div>
                </div>
                
                
                
                <div className="impact-container">
                    <div className="impact-content">
                        <h1>Impacts Of Surgikot</h1>
                        <div className="one">
                            <img src={eco} alt="eco" width="50px" height="50px" />
                            <h1>Economic</h1>
                            <ul><p>High precision smart medical robotic device.</p></ul>  
                            <ul><p>Potential to provide employment.</p></ul>  
                            <ul><p>World class surgery at very low cost – Medical tourism.</p></ul>
                        </div>
                        <div className="two">
                            <img src={social} alt="social" width="50px" height="50px"/>
                            <h1>Social</h1>
                            <ul><p>Increased precision and health security for all.</p></ul>
                            <ul><p>Surgi-kot brings advanced surgeries to the last mile .</p></ul>
                            <ul><p>Life saving surgeries done at affordable cost.</p></ul>
                        </div>
                        <div className="one">
                            <img src={environ} alt="environ" width="50px" height="50px" />
                            <h1>Environmental</h1>
                            <ul><p>Low electricity consumption.</p></ul>
                            <ul><p>Multifunctional - same device for different end effects.</p></ul>
                            <ul><p>Life saving surgeries done at affordable cost.</p></ul>
                        </div>

                    </div>
                </div>
            </div>
        </div>

        </div>
        
        <Footer />
        </>
    );
}
export default Prodsurgikot;
