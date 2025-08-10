import React, { useState, useEffect } from 'react';
import './Imgrotatecheri.css';
// import currentImage from './Cheribot.png';
const Imgrotatecheri = ({ image1, image2 }) => {
  const [currentImage, setCurrentImage] = useState(image1);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prevImage) => (prevImage === image1 ? image2 : image1));
    }, 6000); // Change image every 3 seconds

    return () => clearInterval(interval); // Clean up the interval on component unmount
  }, [image1, image2]);

  return (
    <div className="imageslider">
      <img src={currentImage} alt="rotating" className="rotatingimage" />
    </div>
  );
};

export default Imgrotatecheri;