
import "./Pro.css"; // Import the CSS file
import { FaArrowCircleRight } from "react-icons/fa";
// import Img1 from "./Surgikot3.png"; 
// import Img2 from "./Cheribot.png"; 
import Imgrotate from './Imgrotate.js';
import React from 'react';
import img1 from './Surgikot2.png';
import img2 from './Surgi2.png';

import imgcheri1 from './Cheri1.png';
import imgcheri2 from './Cheribot.png';
const Pro = () => {
//   const [showSecondImage, setShowSecondImage] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       if (window.scrollY > window.innerHeight * 0.3) {
//         setShowSecondImage(true);
//       } else {
//         setShowSecondImage(false);
//       }
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

  return (
    <div className="mob">
      <a href="/prodsurgikot" className="link-container"><h2>Surgikot <FaArrowCircleRight className="arrow-icon" /> </h2></a>
      <div className="sur">
            <React.StrictMode>
            <Imgrotate image1={img1} image2={img2} />
            </React.StrictMode>
        </div>
      {/* <img
        src={Img1}
        alt="First"
        className={`image ${showSecondImage ? "hide" : ""}`}
      /> */}
      <a href="/prodcheri" className="link-container"><h2>Cheribot <FaArrowCircleRight className="arrow-icon" /> </h2></a>
      <div className="cheri">
            <React.StrictMode>
                    <Imgrotate image1={imgcheri1} image2={imgcheri2} />
            </React.StrictMode>
        </div>
      {/* <img
        src={Img2}
        alt="Second"
        className={`image second ${showSecondImage ? "show" : ""}`}
      /> */}
    </div>
  );
};

export default Pro;
