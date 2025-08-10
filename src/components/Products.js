import PageWrapper from './PageWrapper.js';
import React from 'react';

import Slider from 'react-slick';
import { Link } from 'react-router-dom';
import S from "./Surgikot3.png";
import C from "./Cheribot.png";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

import Pro from './Pro.js';






const Products = () => {
  const settings = {
    arrows: true,
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1
  };
  
  return (
    <PageWrapper 
        title="Our Products" 
        subtitle="Discover our cutting-edge robotic surgical solutions and bionic technology innovations."
    >
        <div className="products-container">
            <Slider {...settings}>
                <div className="product-slide">
                    <img src={S} alt="Surgikot" />
                    <h3>Surgikot</h3>
                    <p>WORLD'S FIRST THUMB - CONTROLLED ROBOTIC SURGICAL DEVICE</p>
                    <Link to='/Prodsurgikot' className="btn-home">Learn More</Link>
                </div>
                
                <div className="product-slide">
                    <img src={C} alt="Cheribot" />
                    <h3>Cheribot</h3>
                    <p>AI VISION REPLICATING EXACT HUMAN HAND WITH 15 DEGREES OF FREEDOM</p>
                    <Link to='/Prodcheri' className="btn-home">Learn More</Link>
                </div>
            </Slider>
        </div>
        
        <Pro />
    </PageWrapper>
  );
}

export default Products;