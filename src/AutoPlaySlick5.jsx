import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./AutoPlaySlick5.css";

function AutoPlaySlick5() {
  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    speed: 4000, 
    autoplaySpeed: 3000, 
    cssEase: "linear", 
    pauseOnHover: true,
    pauseOnFocus: false,
  };

  return (
    <div className="slider-container5">
      <Slider {...settings}>
        <div>
          <h2>
            It’s been a great experience working with AlEhsa — their team
            quickly grasped our vision and brought it to life with precision and
            creativity.
          </h2>
          <h2>Eleanor Pena</h2>
          <p>Senior Director</p>
        </div>
        <div>
          <h2>
            AlEhsa delivered exactly what we needed, aligning perfectly with our
            goals and exceeding expectations in both quality and execution.
          </h2>
          <h2>Brooklyn Simmons</h2>
          <p>Senior Developer</p>
        </div>
        <div>
          <h2>
            It’s been a great experience working with AlEhsa — their team
            quickly grasped our vision and brought it to life with precision and
            creativity.
          </h2>
          <h2>Eleanor Pena</h2>
          <p>Senior Director</p>
        </div>
        <div>
          <h2>
            AlEhsa delivered exactly what we needed, aligning perfectly with our
            goals and exceeding expectations in both quality and execution.
          </h2>
          <h2>Brooklyn Simmons</h2>
          <p>Senior Developer</p>
        </div>
      </Slider>
    </div>
  );
}

export default AutoPlaySlick5;