import React, { useState, useEffect } from 'react';
import './Imgrotate.css';
import currentImage from './Surgikot3.png';
const Imgrotate = ({ image1, image2 }) => {
  const [currentImage, setCurrentImage] = useState(image1);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prevImage) => (prevImage === image1 ? image2 : image1));
    }, 6000); // Change image every 3 seconds

    return () => clearInterval(interval); // Clean up the interval on component unmount
  }, [image1, image2]);

  return (
    <div className="image-slider">
      <img src={currentImage} alt="rotating" className="rotating-image" />
    </div>
  );
};

export default Imgrotate;