import Header from './Head.js';
import Footer from './Foot.js';
import award5 from './award5.png';

import contone from './contone.png';
import conttwo from './conttwo.png';
import contthree from './contthree.png';
import award1 from './award1.png';
import award2 from './award2.png';
import award3 from './award3.png';
import award4 from './award4.png';
import './Achievement.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBox, faHandHoldingHeart, faAward } from '@fortawesome/free-solid-svg-icons';
import React, { useEffect, useState,useRef } from 'react';
function Award(){
  const Counter = ({ target, label ,icon}) => {
    const [count, setCount] = useState(0);
    const counterRef = useRef(null);
    const hasAnimated = useRef(false); 
    useEffect(() => {
      const duration = 2000; 
      const stepTime = 50; 
      const steps = duration / stepTime;
      const increment = target / steps;
      let startValue = 0;
      const updateCounter = () => {
        startValue += increment;
        if (startValue >= target) {
          setCount(Math.floor(target));
        } else {
          setCount(Math.floor(startValue));
          requestAnimationFrame(updateCounter);
        }
      };
      const handleIntersection = (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true; 
            updateCounter();
          }
        });
      };
      const observer = new IntersectionObserver(handleIntersection, {
        threshold: 0.5 
      });
      if (counterRef.current) {
        observer.observe(counterRef.current);
      }
      return () => {
        if (counterRef.current) {
          observer.unobserve(counterRef.current);
        }
      };
    }, [target]);
    return (
      <div className="counter" ref={counterRef}>
        <FontAwesomeIcon icon={icon} size="3x" />
        <div className="number">{count}+</div>
        <div className="label">{label}</div>
      </div>
    );
};
      return(
        <>
            <Header />
            <div className="achbody">
                <div className="contactslider">
                    <div className="slides">
                        <div className="slide">
                            <img src={contone} alt="one" className="contslide-image" />
                        </div>
                        <div className="slide">
                            <img src={contthree} alt="three" className="contslide-image" />
                        </div>
                        <div className="slide">
                            <img src={conttwo} alt="two" className="contslide-image" />
                        </div>
                    </div>
                </div>
                <div className="tit">
                    <h1>Awards / Recognition</h1>
                </div>
                <div className="sec-ach">
                  <div className="container-cm">
                  <img src={contthree} alt="cm" className="cm" />
                      <div className="content-cm">
                          <div>
                          <h1>Award From Hon'ble Chief Minister of TamilNadu</h1> <br /> 
                          <p>Received an award from the Tamil Nadu Government, presented by Chief Minister M.K. Stalin, for the development of a handheld powered high-precision robotic surgical device.</p>
                          </div>
                      </div>
                  </div> 
                  <div className="container-msmeminister">
                  <img src={award1} alt="msme" className="msmeminister" />
                      <div className="content-msmeminister">
                          <div>
                          <h1>Award From MSME Minister</h1> <br /> 
                          <p>We are extremely pleased and happy to share that our team received a cash award from the honourable MSME Minister, T.M. Anbarasan for the innovation of India’s first automated Minimally invasive surgical tool for the year 2021. We consider it to be a privilege for considering and recognizing our effort.</p>
                          </div>
                      </div>
                  </div> 
                  <div className="container-sisfs">
                  <img src={award2} alt="sisfs" className="sisfs" />
                      <div className="content-sisfs">
                          <div>
                          <h1>Startup India Seed Fund (SISFS)</h1> <br /> 
                          <p>We appreciate Indigram Labs Foundation (ILF) for helping us to receive the Startup India Seed Fund (SISFS) from the Central Government of India worth 1.2 million INR. The Startup India Seed Fund Scheme (SISFS) intends to give financial support to entrepreneurs for market entry, product testing, prototype building, proof of concept, and commercialization. It is our immense pleasure to thank and express our gratitude to the Central Government of India for giving this opportunity.</p>
                          </div>
                      </div>
                  </div> 
                  <div className="container-ivp">
                  <img src={award3} alt="ivp" className="ivp" />
                      <div className="content-ivp">
                          <div>
                          <h1>Innovation Voucher Programme</h1> <br /> 
                          <p>We are delighted and grateful to the State Government of Tamil Nadu for providing us with the Innovation Voucher Programme. The Innovation Voucher Programme (IVP) is a grant-in-aid programme to support innovations and research of MSMEs and manufacturing start-ups. In order to assist MSMEs in innovation, this programme intends to make use of the strengths of research institutes as Knowledge Partners (KPs) to the higher education institutions.</p>
                          </div>
                      </div>
                  </div> 
                  <div className="container-anic">
                  <img src={award4} alt="anic" className="anic" />   
                      <div className="content-anic">
                          <div>
                          <h1>Atal New India Challenge</h1>
                          <p>With pleasure we share that we have won the ANIC award worth of 1 crore INR. ANIC is an effort of AIM, NITI Aayog . ANIC aims to find, pick, support, and develop technology-based breakthroughs that address societal relevant and national-level sectoral problems, using a grant-based system.
                          </p>
                          </div>
                      </div>
                  </div> 
                  <div className="container-fitt">
                  <img src={award5} alt="fitt" className="fitt" />
                      <div className="content-fitt">
                          <div>
                          <h1>Award From FITT </h1> <br /> 
                          <p>The Biotechnology Industry Research Assistance Council (BIRAC) awarded a grant of ₹50 lakhs through the Foundation for Innovation and Technology Transfer (FITT), IIT Delhi, to support the development of a high-precision robotic surgical device.</p>
                          </div>
                      </div>
                  </div> 
                </div>
                <div class="counters">
                 <h1>Statistics</h1>   
                <Counter target={1} label="Products"  icon={faBox} />
                <Counter target={10} label="SupportedBy" icon={faHandHoldingHeart}  />
                <Counter target={10} label="Awards" icon={faAward} />
                </div>
        </div>
        
         <Footer />  
         
        </>
    );
}
export default Award;