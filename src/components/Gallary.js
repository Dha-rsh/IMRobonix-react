import Header from './Head.js';
import Footer from './Foot.js';
import './Gallarys.css';

import interngrpwr from './interngrpwr.png';
import sut1 from './sut1.png';


import sut2 from './sut2.png';
import sut3 from './sut3.png';
import aus1 from './aus1.png';
import aus2 from './aus2.png';
import aus3 from './msme.png';
import ptr1 from './ptr1.png';
import ptr2 from './ptr2.png';
import ptr3 from './ptr3.png';
import interngrpwi from './interngrpwi.png';
import interngrpwm from './interngrpwm.png';
function Gallary() {
    return (
        <>
        <Header />
        <div className="gal-container">
            <div className="gal-content">
                <h1>Imrobonix Innovations in Focus</h1>
                {/* <h4>Innovations in Focus </h4> */}
                <h2 className="lin">Exploring the Future</h2>
            </div>
        </div>
        

        {/* <div className="gal-container">
        <div className="gal-content">
            
            <span><h1>Imrobonix</h1></span>
            <span><h3>Innovations in Focus</h3></span>
            <h2 className="lin">
            <span className="word word1">Exploring</span> <span className="word word2">the Future</span>
            </h2>
        </div>
        </div> */}

        <div className="gaal">

        <div className="galbody2">
        <div className="intern-container">
            <div className="intern-content">
                <h1>Our Interns - June 2024</h1>
                <p>At Imrobonix, we believe in nurturing young talent and providing them with opportunities to grow and learn. Our internship program is designed to give students and recent graduates hands-on experience in the field of robotics, web development and artificial intelligence. This June, we had the pleasure of hosting a talented group of interns who worked on various projects and demonstrated exceptional skills and dedication.</p>
                <div className="intern-gallery">
                    <img src={interngrpwi} alt="intern 1" className="intern1" />
                    <img src={interngrpwm} alt="intern 2" className="intern2" />
                    <img src={interngrpwr} alt="intern 3" className="intern3" />
                </div>
            </div>
        </div>
        </div>
        <div className="galbody3">
        <div className="ptr-container">
            <div className="ptr-content">
                <h1> Meet with Minister Dr .P .Thiaga Rajan at iTNT.</h1>
                <p>Completely honored to showcase our attainments in the presence of Dr P Thiaga Rajan (PTR),Ministry of Information & Technology,Tamilnadu, who has also served as a Finance minster earlier.
                Overwhelmed by his gentle nudge of positive response to give us the courage to believe in ourselves</p>
                <div class="ptr-gallery">
                <div class="ptr-item pt1"><img src={ptr1} alt="Image 2"/></div>
                <div class="ptr-item pt2"><img src={ptr2} alt="Image 3"/></div>
                <div class="ptr-item pt3"><img src={ptr3} alt="Image 4"/></div>
                </div>
            </div>
        </div>
        </div>
        <div className="galbody">
        <div className="startupthiruvizha-container">
            <div className="startupthiruvizha-content">
                <h1>StartUp Thiruvizha -Codissia Trade Fair Complex</h1>
                <p>We had the priviliege to discuss our product with honourable Tamilnadu ministers T.M.Anbarasu (MSME Minister), Dr. TRB Rajaa (Industry Minister) and Coimbatore district collector Mr. Kranthi kumar Rati (IAS officer).</p>
                <div class="grid-gallery">
                <div class="grid-item i1"><img src={sut1} alt="Image 2"/></div>
                <div class="grid-item i2"><img src={sut2} alt="Image 3"/></div>
                <div class="grid-item i3"><img src={sut3} alt="Image 4"/></div>
                </div>
            </div>
        </div>
        </div>
        <div className="galbody4">
        <div className="aus-container">
            <div className="aus-content">
                <h1> Meet with Ministers Mr.Mano Thangaraj T (Tamilnadu IT Minister) and Mr. Stephen Dawson (Australia Minister) at iTNT.</h1>
                <p>We had the priviliege to discuss our product with honourable Ministers Mr.Mano Thangaraj T (Tamilnadu IT Minister) and Mr. Stephen Dawson (Australia Minister) at Tamil Nadu Technology Hub (iTNT).</p>
                <div class="aus-gallery">
                <div class="aus-item i1"><img src={aus1} alt="Image 2"/></div>
                <div class="aus-item i2"><img src={aus2} alt="Image 3"/></div>
                <div class="aus-item i3"><img src={aus3} alt="Image 4"/></div>
                </div>
            </div>
        </div>
        </div>

        </div>
        
        <Footer />
        </>
    );
}
export default Gallary;