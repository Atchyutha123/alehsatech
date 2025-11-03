import React from 'react';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import checkmark from "../public/checkmark.svg"
import "./SliderinServices.css"

const SliderinServices = () => {
    const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    speed: 2000,
    autoplaySpeed: 2000,
    cssEase: "linear"
  };
  return (
    <div className="slider-container">
      <Slider {...settings}>
        <div className='slider'>
            <img src={checkmark}/>
            <h3>Our Products</h3>
        </div>
        <div className='slider'>
            <img src={checkmark}/>
            <h3>Analytics</h3>
        </div>
        <div className='slider'>
            <img src={checkmark}/>
            <h3>Technology Operations</h3>
        </div>
        <div className='slider'>
            <img src={checkmark}/>
            <h3>Applications</h3>
        </div>
        <div className='slider'>
            <img src={checkmark}/>
            <h3>Bussiness Operations</h3>
        </div>
        <div className='slider'>
            <img src={checkmark}/>
            <h3>Consulting</h3>
        </div>
      </Slider>
    </div>
  );
}

export default SliderinServices