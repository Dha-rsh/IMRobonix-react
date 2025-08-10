import './Teamss.css';
import Header from './Head.js';
import Footer from './Foot.js';
import iyy from './iyybg.png';
import mani from './Manibg.png';


import anuradha from './Anuradhabg.png';
import bala from './Balabg.png';
import palani from './Palanibg.png';
import ganapathy from './Ganapathybg.png';
import giri from './Giribg.png';
import dani from './Danibg.png';
import lakshmi from './Lakshmibg.png';
// import Ttitle from './Ttitle.png';


import icon from './Icon.png';
import vibubg from './vibubg.png';
import prembg from './prembg.png';
import adhyabg from './adhyabg.png';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLinkedin } from '@fortawesome/free-brands-svg-icons';

function Team() {
    return(
        <>
        <Header />
        
        <div className="tbody">
        <div className="bbody">
        {/* <img src={Ttitle} alt="Ttitle" className="Ttitle" /> */}
        <div className="teamtitle">
            <h1>Meet the Minds Behind Innovation </h1>
            <h2 className="line">The Imrobonix Team</h2>
        </div>
        {/* <div className="hea-container">
            <div className="hea-content">
                <h1>Our Team</h1>
            </div>
        </div> */}
        
        
        <div className="topic-container">
            <div className="topic-content">
                <div className="topica"><a href="#board-od-directors"><h2>Board Of Directors</h2></a></div>
                <div className="topicb"><a href="#medical-advisors"><h2>Medical Advisors</h2></a></div>
                <div className="topicc"><a href="#medical-team"><h2>Medical Team</h2></a></div>
                <div className="topicd"><a href="#technical-advisors"><h2>Teachnical Advisors</h2></a></div>
                <div className="topicd"><a href="#rnd"><h2>Research & Development</h2></a></div>
            </div>
        </div>
        </div>
        <div className="teambody">
         <div className="board-container">
            <div className="board-content">
                <div id="board-of-directors">
                <h1><div className='custom-under'>Board Of Directors</div></h1>
                </div>
            </div>
        </div>
        
        <div className="cto-container">
                    
                    <img src={iyy} alt="iyy" className="biyy" />
                    
                    <a href="https://www.linkedin.com/in/iyyappan-madasamy-59374612b/" target="_blank" rel="noopener noreferrer" className="ilinkedin-link">
                    
                        <FontAwesomeIcon icon={faLinkedin} />
                    </a>
                    
                
                <div className="cto-content">
                    
                    <h2>CHIEF TECHNOLOGY OFFICER & CO-FOUNDER</h2>
                    <h1>M.Iyyappan
                    
                    </h1>
                    <p>
                        Mr. Iyyappan completed his Master’s in Robotics and Artificial Intelligence from Warsaw University Europe, he had a deep desire and a vision to develop advanced robotic health care products at an affordable cost to benefit the society. He has more than 4 years of experience and a self-paced rigorous Research and Development Engineer. His clear vision paved the way to set-up health based Robotic manufacturing company IMRobonix private limited in Tamil Nadu for making high-tech robotic systems with a wide application.
                    </p>
                </div>
        </div>

        <div className="co-container">
                
            <div className="co-content">
                
                <h2>DIRECTOR & CO-FOUNDER</h2>
                <h1>C A. Manickanthan</h1>
                <p> 
                Mr. Manickanthan has more than 3 years of experience in Robotics and Automation Industry. He is a technical robot programmer and an Economist. He has experience in programming Bionic arm, industrial robots. Currently, He is serving as the Director of IMROBONIX. He has successfully completed a project based on “The economic crisis due to constant climatic change” and was awarded as Young Scientist for his exemplary work.
                </p>
            </div>
            <div className="image-container">
                
                <img src={mani} alt="iyy" className="ciyy" />
                <a href="https://www.linkedin.com/in/manickanthan-c-a-b79a3b193/" target="_blank" rel="noopener noreferrer" className="mlinkedin-link">
                    <FontAwesomeIcon icon={faLinkedin} />
                </a>
                
                
            </div>
        </div>
        <div className="madv-container">
            <div className="madv-content">
                <div id="medical-advisors">
                <h1><div className='custom-under'>Medical Advisors</div></h1>
                </div>
            </div>
        </div>


        <div className="cma-container">
            
            <img src={anuradha} alt="iyy" className="cmaiyy" />
            <a href="https://www.linkedin.com/in/dr-anuradha-sunil-18a54a24/" target="_blank" rel="noopener noreferrer" className="cmalinkedin-link">
                <FontAwesomeIcon icon={faLinkedin} />
            </a>
            
                
                <div className="cma-content">
                    
                    <h2>CHIEF MEDICAL ADVISOR</h2>
                    <h1>Dr. Anuradha Sunil </h1>
                    <p>
                    Dr. Anuradha Sunil has over 25 years of experience in healthcare across the spectrum. Her Experience includes competitive bidding, strategic planning and implementation of health projects on a large scale. She is a Member of the Royal College of General Practitioners (MRCGP) of the United Kingdom (UK). Currently working with the Govt of Tamil Nadu and then the National Health Services (NHS) in the UK.
                    </p>
                </div>
        </div>

        <div className="ls-container">
                
            <div className="ls-content">
                
                <h2>LAPTROSCOPIC SURGEON</h2>
                <h1>Dr P.Subramanian</h1>
                <p> 
                Dr. P. Subramanian is a Chief Laparoscopic Surgeon in India. He has more than 25 years of experience in the medical field. He has been a prodigy in the field of Laparoscopy since he began his profession. He is one of the very famous and well-known surgeon in the Southern part of India. He is also the Director of Subbulakshmi Nursing Home, Tenkasi.
                </p>
            </div>
            <div className="image-container">
                
                <img src={icon} alt="iyy" className="lsiyy" />
                {/* <a href="https://www.linkedin.com/in/iyyappan-profile" target="_blank" rel="noopener noreferrer" className="lslinkedin-link">
                    <FontAwesomeIcon icon={faLinkedin} />
                </a> */}
                
                
            </div>
        </div>

        <div className="mt-container">
            <div className="mt-content">
                <div id="medical-team">
                <h1><div className='custom-under'>Medical Team</div></h1>
                </div>
            </div>
        </div>

        

        <div className="ur-container">
                    
                <img src={palani} alt="iyy" className="uriyy" />
                
                <a href="https://www.linkedin.com/in/palani-narayanan-1b06172b/" target="_blank" rel="noopener noreferrer" className="urlinkedin-link">
                
                    <FontAwesomeIcon icon={faLinkedin} />
                </a>
                    
                
                <div className="ur-content">
                    
                    <h2>MS Mch, UROLOGIST (SURGEON & TEAM LEAD)</h2>
                    <h1>DR. Palani Narayanan</h1>
                    <p>
                        Dr. Palani is a Urologist and has over 8 years of experience. He aims and hopes to expand the use of Minimally Invasive Surgery in resource-constrained settings. He is a well-known surgeon from Tenkasi who presented to us his perspective of difficulty with the then existing medical device to operate laparoscopy surgery. His and along with other surgeon’s issue later became our source of initial idea, which led to the creation of our first product Surgi-Kot.
                    </p>
                </div>
        </div>

        

        <div className="mur-container">
                
            <div className="mur-content">
                
                <h2>MS Mch, UROLOGIST</h2>
                <h1>Dr R.Nandhakumar</h1>
                <p> 
                Dr. NandhaKumar is a urologist with more than 8 years of experience. He is a medical Professor in KAPV Govt Medical College,Trichy. He is also an urologist Consultant at Apollo Hospitals, Trichy.
                </p>
            </div>
            <div className="image-container">
                
                <img src={icon} alt="iyy" className="muriyy" />
                {/* <a href="https://www.linkedin.com/in/iyyappan-profile" target="_blank" rel="noopener noreferrer" className="murlinkedin-link">
                    <FontAwesomeIcon icon={faLinkedin} />
                </a> */}
                
                
            </div>
        </div>



        



        <div className="gs-container">
                    
            <img src={ganapathy} alt="iyy" className="gsiyy" />
            
            {/* <a href="https://www.linkedin.com/in/iyyappan-profile" target="_blank" rel="noopener noreferrer" className="gslinkedin-link">
            
                <FontAwesomeIcon icon={faLinkedin} />
            </a> */}
                
            
            <div className="gs-content">
                
                <h2>MS, GENERAL SURGEON</h2>
                <h1>Dr N.Ganapathy</h1>
                <p>
                Dr. N. Ganapathy is a medical Professor in the Department of Surgery, Govt Theni Medical College. He is also a Consultant and Surgeon at Sathyanesan hospital, Chinamannur.
                </p>
            </div>
        </div>

        

        <div className="mp-container">
                
            <div className="mp-content">
                
                <h2>MEDICAL PROFESSOR, ESIC MEDICAL COLLEGE & PGIMSR</h2>
                <h1>Dr.Balasubramanian</h1>
                <p> 
                Dr. Balasubramanian is a General & Minimal Access Surgeon with propitious attitude and work culture. He is curious about academic and teaching endeavours. He received a Fellowship and appropriate training in minimal access surgery at Madras Medical College. Surgery including gastroenterology and minimal access are his areas of focus.
                </p>
            </div>
            <div className="image-container">
                
                <img src={bala} alt="iyy" className="mpiyy" />
                {/* <a href="https://www.linkedin.com/in/iyyappan-profile" target="_blank" rel="noopener noreferrer" className="mplinkedin-link">
                    <FontAwesomeIcon icon={faLinkedin} />
                </a> */}
                
                
            </div>
        </div>













        <div className="ta-container">
            <div className="ta-content">
                <div id="technical-advisors">
                <h1><div className='custom-under'>Technical Advisors</div></h1>
                </div>
            </div>
        </div>

        

        <div className="cta-container">
                    
            <img src={giri} alt="iyy" className="ctaiyy" />
            
            <a href="https://www.linkedin.com/in/giridharan-krishnamurthy-07416120/" target="_blank" rel="noopener noreferrer" className="ctalinkedin-link">
                <FontAwesomeIcon icon={faLinkedin} />
            </a>
            <div className="cta-content">
                
                <h2>CHIEF TECHNICAL ADVISOR</h2>
                <h1>Mr. Giridharan</h1>
                <p>
                Mr. Giridharan has more than 30 years of experience in robotics for industrial applications, automation and controls, product and system configuration and application. Specialist in machine vision and robotics.He implemented real-time SPC and machine vision for continuous process monitoring.
                </p>
            </div>
        </div>

        



        <div className="cmre-container">
                
            <div className="cmre-content">
                
                <h2>CHIEF MEDICAL ROBOT EXPERT</h2>
                <h1>Mr. Daniel Christadoss</h1>
                <p> 
                Mr. Daniel has 50 years of experience in automated high speed manufacturing line design, detailed engineering, capital requests, scheduling, and project management. IQ/OQ/PQ efforts were created, reviewed, authorized, and carried out by him. He leads plant automation activities. He has been a technical advisor and consulted in the manufacturing of robotic devices in industrial automation.
                </p>
            </div>
            <div className="image-container">
                
                <img src={dani} alt="iyy" className="cmreiyy" />
                <a href="https://www.linkedin.com/in/daniel-christadoss-25441411/" target="_blank" rel="noopener noreferrer" className="cmrelinkedin-link">
                    <FontAwesomeIcon icon={faLinkedin} />
                </a>
                
                
            </div>
        </div>
        
        
          

        <div className="cee-container">
                    
            <img src={lakshmi} alt="iyy" className="ceeiyy" />
            
            <a href="https://www.linkedin.com/in/glpriya/" target="_blank" rel="noopener noreferrer" className="ceelinkedin-link">
                <FontAwesomeIcon icon={faLinkedin} />
            </a>
            <div className="cee-content">
                
                <h2>CHIEF ELECTRONICS EXPERT</h2>
                <h1>Dr. G. Lakshmi Priya</h1>
                <p>
                Dr. G. Lakshmi Priya is currently working as an Assistant Professor Senior Grade in the Centre for Innovation and Product Development (CIPD) and School of Electronics Engineering (SENSE), VIT University, Chennai. She is specialized in Nanoscale Semiconductor Device Modeling during her research tenure. Her thirst for research lead to 20 SCI/Web of Science indexed publications. She has recently authored a book entitled as, “Dielectric and Work Function Engineered Doping-Less Tunnel FET”. She is a Life Member of ISTE and Associate Member of IEI (AMIE).
                </p>
            </div>
        </div>


        </div>

        <div className="teabody">

        <div className="rnd-container">
            <div className="rnd-content">
                <div id="rnd">
                <h1><div className='custom-under'>Research And Development</div></h1>
                </div>
            </div>
        </div>

        <div className="rd-container">
            <div className="rd-content">
                <div className='item'>

                <div className="i-container">

                    <img src={iyy} alt="iyy" className="iiyy" />
                    
                    <a href="https://www.linkedin.com/in/iyyappan-madasamy-59374612b/" target="_blank" rel="noopener noreferrer" className="linkedin-link">
                        <FontAwesomeIcon icon={faLinkedin} />
                    </a>
                </div>
                
                <h1>M.Iyyappan</h1>
                <h2>R & D ROBOTICS</h2>
                
                </div>
                
                
                <div className='item'>
                <div className="i-container">
                <img src={mani} alt="iyy" className="miyy" />
                <a href="https://www.linkedin.com/in/manickanthan-c-a-b79a3b193/" target="_blank" rel="noopener noreferrer" className="linkedin-link">
                        <FontAwesomeIcon icon={faLinkedin} />
                    </a>
                </div>
                <h1>C A.Manickanthan</h1>
                <h2>RESEARCH & ROBOT PROGRAMMER</h2>
                
                </div>
                
                <div className='item'>
                <div className="i-container">
                <img src={prembg} alt="iyy" className="miyy" />
                {/* <a href="https://www.linkedin.com/in/iyyappan-profile" target="_blank" rel="noopener noreferrer" className="linkedin-link">
                        <FontAwesomeIcon icon={faLinkedin} />
                    </a> */}
                </div>
                <h1>Mr. Prem Prakash</h1>
                <h2>R & D CONTROL SYSTEM ENGINEER</h2>
                
                </div>
                
                
                
                
                <div className='item'>
                <div className="i-container">
                <img src={vibubg} alt="iyy" className="viyy" />
                <a href="https://www.linkedin.com/in/vibushita-srinivasan-1a6450203/" target="_blank" rel="noopener noreferrer" className="linkedin-link">
                        <FontAwesomeIcon icon={faLinkedin} />
                    </a>
                </div>


                <h1>S.Vibushita</h1>
                <h2>RESEARCH ASSISTANT</h2>
                
                </div>
                
                
                <div className='item'>
                <div className="i-container">
                <img src={adhyabg} alt="iyy" className="aiyy" />
                <a href="https://www.linkedin.com/in/aadhya-sujani/" target="_blank" rel="noopener noreferrer" className="linkedin-link">
                        <FontAwesomeIcon icon={faLinkedin} />
                    </a>
                </div>


                <h1>R.Aadhya</h1>
                <h2>RESEARCH ASSISTANT</h2>
                
                </div>
            </div>
        </div>
        </div>

        </div>
        
        <Footer />
        </>
    );
}
export default Team;