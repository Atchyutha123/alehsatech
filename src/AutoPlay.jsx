import React from 'react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import "./AutoPlay.css"
const AutoPlay = () => {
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
    <div className='slider-1'>
        <div className="slider-container-10">
      <Slider {...settings}>
        <div>
          <h3>we innovate & feel it <span style={{marginLeft:"10px", color:"brown"}}>★</span></h3>
        </div>
        <div>
          <h3>we innovate & feel it <span style={{marginLeft:"50px", color:"brown"}}>★</span></h3>
        </div>
        <div>
          <h3>we innovate & feel it <span style={{marginLeft:"10px", color:"brown"}}>★</span></h3>
        </div>
        <div>
          <h3>we innovate & feel it <span style={{marginLeft:"50px", color:"brown"}}>★</span></h3>
        </div>
        <div>
          <h3>we innovate & feel it <span style={{marginLeft:"50px", color:"brown"}}>★</span></h3>
        </div>
        <div>
          <h3>we innovate & feel it <span style={{marginLeft:"50px", color:"brown"}}>★</span></h3>
        </div>
      </Slider>
    </div>
    </div>
  );
}

export default AutoPlay