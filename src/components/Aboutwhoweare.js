import './Aboutwhoweares.css';
import Header from './Head.js';
// import Footer from './Footer.js';
import Footer from './Foot.js';
import about from './About.png';

// import './Whoweare.png';
// import Spark5 from './Spark5.png';
import electrical2 from './electrical2.png';
import Vel from './Vel.png';
import Bbc from './bbc.png';
import med from './med.png';
import mech from './mech.png';
import Startupindia from './Startupindia.png';
import Atal from './Atal.png';
import Birac from './Birac.png';
import DST from './DST.png';
import EDII from './EDII.png';
import Fitt from './Fitt.png';
import Gims from './Gims.png';
import newiyy from './newiyy.png';
import IIITDM from './IIITDM.png';
import Itnt from './Itnt.png';
import Labsindigram from './Labsindigram.png';
import Meity from './Meity.png';

import React, { useEffect } from 'react';
import Startuptn from './Startuptn.png';
const YourComponent = () => {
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
            '.content-partner, .content-spark, .content-mission, .content-who, .content-research, .content-mresearch'
          );
          targets.forEach(target => observer.observe(target));
          return () => {
            targets.forEach(target => observer.unobserve(target));
          };
        }, []); 
    return(
       <>
            <Header />
            
            {/* <div className="sparkbody">
            <img src={Spark5} alt="Spark5" className="Spark" />
            <div className="overlay">
                <h1> Modern Solutions For Better Healthcare </h1>
            </div> */}

            <div className="sparkbody">
                <h1> Modern Solutions For Better Healthcare </h1>
            </div>

            
            <div className="container-who">
            <img src={newiyy} alt="iyy" className="image" />
                <div className="content-who">
                    <div>
                    <h1>Who We Are</h1> <br /> 
                    <h2> Pioneers in Precision Medical Robotics</h2>
                    <p>As the saying goes “Every life matters”, and “ There is no greater wealth
                         in this world than good health”, Life of each and every individual is an
                          asset for their family and to the country. People rush towards doctors to 
                          save the life of their dear ones in case of any health issues. Rapid development 
                          in medical robotics is a great relive to both the patients and the Doctors.
                           However statistical record says that 1 in every 112,000 surgical procedures 
                           leads to an error which may even lead to life threatening consequences. 
                           In light of such a serious impediment in Health sector, ImRobonix was established 
                           by Mr. Iyyappan and other co-founders on 2021 to revolutionize Medical Robotics 
                           and embrace the healthcare world in a more sustainable 
                        way by inventing cost efficient and high precision medical Robots.</p>
                    </div>
                </div>
            </div>
            {/* </div> */}
            <div className="container-spark">
                <div className="content-spark">
                    <div><h1>Spark For The Innovation</h1></div><br/>  
                    <p>Dr. Palani, a famous surgeon from Tamil Nadu, 
                        India drew to our attention a real-world problem that served 
                        as the fuel to our innovation. He learned that the current minimally invasive 
                        surgical device, both manual and Robotic system ,is rather difficult to use and operate. 
                        He presented all the practical difficulties to the company's founder, 
                        Mr. Iyyappan. After the rigorous analysis and detailed discussion with the experts,
                        Mr. Iyyappan along with his team was able to create and produce a multipurpose, 
                        high-precision, bio-medical device. A team constituting people across the Globe were
                         handpicked to address the aforementioned problem after assessing the technical
                          difficulties in a manually controllable MIS tool and high cost robotic systems. 
                          Our product aims to be the first robotic surgical tool controlled by the thumb that
                           has characteristics similar to the human hand.</p>
                </div>
            </div>
            <div className="container-mission">
            <img src={about} alt="Our Team" className="about" />
                <div className="content-mission">
                    <div>
                    <h1>Mission & Vission</h1> <br /> 
                    <h2>Innovate, Develope, High-Precision</h2>
                    <p>Our mission is to innovate, develop, and deliver high-precision, cost-effective medical
                         robotic equipment that enhances functionality for doctors. We aim to spread the advantages 
                         of robotic surgery to hospitals worldwide, promoting inclusive healthcare development. 
                         Our vision is to revolutionize the healthcare industry with sustainable, comprehensive, 
                         and exceptional robotic solutions, ensuring advanced medical care is accessible to all. By integrating cutting-edge technology, we strive to improve patient outcomes and support the global medical community in achieving superior healthcare standards.</p>
                    </div>
                </div>
            </div>
            <div className="container-research">
                <div className="content-research">
                    <h1>Electrical Research</h1>
                    <div className="elec-h"><h2>Pioneering Electrical Research Transforms Surgical Precision</h2></div>
                    <p>Continuous learning is essential for success in any field. The relentless efforts of ordinary individuals have led to today’s advanced, tech-driven world. Electrical and electronic innovations are in a constant race, turning the impossible into reality. Now, artificial intelligence is shaping the future, transforming life into a dreamlike experience. Our team developed Surgi-Kot to ease complex surgeries by converting unrestricted hand gestures into precise laparoscopic maneuvers. Imrobonix's electrical crew played a crucial role in this innovation. We, as dedicated young minds, meticulously followed a roadmap to ensure its success.
                    </p>
                </div>
                <div className="image-container">
                <img src={electrical2} alt="electrical" className="img-research" />
                </div>
            </div>
            <div className="container-mresearch">
            <img src={med} alt="Our Team" className="about" />
                <div className="content-mresearch">
                    <div>
                    <h1>Medical Research</h1> <br /> 
                    <h2>Revolutionary Thumb-Controlled Surgical Robot</h2>
                    <p>Surgi-Kot, our revolutionary surgical robot, is the world's first thumb-controlled device. Designed to enhance surgical precision, it operates via a joystick-like thumb control, offering high accuracy and flexibility. Our team dedicated months to this project, aiming to reduce surgical errors and improve outcomes. Surgi-Kot’s innovative design decreases surgeon difficulty and minimizes post-surgery complications, making it a groundbreaking advancement in robotic surgery. We’re proud to introduce this cutting-edge technology for a more successful surgical experience.</p>
                    </div>
                </div>
            </div> 
            <div className="container-research">
                <div className="content-research">
                    <div className="mechh"><h1>Mechanical Research</h1></div>
                    <h2>Cheri-Bot’s Human-Like Robotic Arm</h2>
                    <p> Whole world stops if we stop moving.Movement plays a salient role in everybody’s life. Our team has worked under the project Cheri-bot which focuses on the robotic arm, highly focusing on the replica of human hand and behaviour. Our team has worked under this project months together to yield the best outcome. Our project focuses on helping people who are physically challenged with respect to arm and hand. Our primary aim is to make them feel absolutely normal in par with anybody else around by providing them with the robotic arm which is as similar as the human replication.</p>
                </div>
                <div className="image-container">
                <img src={mech} alt="mech" className="img-mresearch" />
                </div>
            </div> 
            <div className="test-container">
            <h1>Testimonials</h1>
                    <div className="test-content">
                        <div className="one">
                            <h2>Catherin</h2>
                            <h4>Anna University ,ACT</h4>
                            <ul><p>Cheribot surgikot - Really nice & user friendly , cost effective need more like this in future</p></ul>
                        </div>
                        <div className="one">
                            <h2>Dilip Kumar Chekuri</h2>
                            <h4>CEO Medivalley</h4>
                            <ul><p>IMROBONIX, as a startup is been known to me for years and have seen their consistency in their work environment which helped them a lot in many way to mould them and structure them in all possible forms. Our company had many commitments regarding work with the IMROBONIX company, and the work accomplished by them was fantastic within the short span of time. Our team congratulate whole heartily for their best fortune and victory</p></ul>
                        </div>
                        <div className="one">
                            <h2>Dr.Dnyaneshwar Veer</h2>
                            <h4>ICAS</h4>
                            <ul><p>Teamwork is the key to achieve any big shots. IMROBONIX stands as a living example for the same and is constantly inspiring us via their strategies towards the work commencement and commitment towards their work environment. Hoping for the success of their working environment.</p></ul>
                        </div>
                        <div className="one">
                            <h2>Miyah Myles</h2>
                            <h4>Marketing</h4>
                            <ul><p>I've worked with literally hundreds of HTML/CSS developers and I have to say the top spot goes to this guy. This guy is an amazing developer. He stresses on good, clean code and pays heed to the details. I love developers who respect each and every aspect of a throughly thought out design and do their best to put it in code. He goes over and beyond and transforms ART into PIXELS - without a glitch, every time.

user</p></ul>
                        </div>
                        <div className="one">
                            <h2>Cholarani supdt</h2>
                            <h4>CSRC, Anna University</h4>
                            <ul><p>Really innovative excellent product designed to reduce the cost of surgery almingthe economically Backward Class . Congratulation</p></ul>
                        </div>
                    </div>
                </div>
            <div className="container-partner">
                <div className="content-partner">
                    <h1>Supported By</h1>
                    <img src={Startuptn} alt="Startuptn" className="Startuptn" />
                    <img src={Startupindia} alt="Startupindia" className="Startupindia" />
                    <img src={Labsindigram} alt="Labsindigram" className="Labsindigram" />
                    <img src={Atal} alt="Atal" className="Atal" />
                    <img src={Fitt} alt="Fitt" className="Fitt" />
                    <img src={Itnt} alt="Itnt" className="Itnt" />
                    <img src={Vel} alt="Vel" className="Vel" />
                    <img src={Gims} alt="Gims" className="Gims" />
                    <img src={IIITDM} alt="IIITDM" className="IIITDM" />
                    <img src={DST} alt="DST" className="DST" />
                    <img src={Birac} alt="Birac" className="Birac" />
                    <img src={Meity} alt="Meity" className="Meity" />
                    <img src={EDII} alt="EDII" className="EDII" />
                    <img src={Bbc} alt="Bbc" className="Bbc" />
                </div>
            </div>
            
            <Footer />
            
        </>
    );
}
export default YourComponent;
