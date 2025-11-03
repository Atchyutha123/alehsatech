import React from 'react'
import "./OurTestimonial.css"
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import professionalMan from "../public/Professional man.jpg"

const OurTestimonial = () => {
  const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    speed: 3000,
    autoplaySpeed: 3000,
    cssEase: "linear",
  };
  return (
    
    <div className="slider-container3">
      <Slider {...settings}>
        <div className="block1">
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <img
              src={professionalMan}
              alt="professional man"
              width="60px"
              height="60px"
            />
            <div className="block1-1">
              <p>Brooklyn Simons</p>
              <p>Acme Co.</p>
            </div>
          </div>
          <div className='block1-3'>
                <p style={{ width: "350px" }}>
                This team exceeded my expectations! They were punctual and
                meticulous. My office has looked better. Will use them again!
                </p>
                <p>★★★★★</p>
          </div>
          
        </div>
        <div className="block1">
            <div className='block1-3'>
                <p style={{ width: "350px" }}>
                    This team exceeded my expectations! They were punctual and
                    meticulous. My office has looked better. Will use them again!
                </p>
                <p>★★★★★</p>
            </div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <img
              src={professionalMan}
              alt="professional man"
              width="60px"
              height="60px"
            />
            <div className="block1-1">
              <p>Brooklyn Simons</p>
              <p>Acme Co.</p>
            </div>
          </div>
        </div>
        <div className="block1">
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <img
              src={professionalMan}
              alt="professional man"
              width="60px"
              height="60px"
            />
            <div className="block1-1">
              <p>Brooklyn Simons</p>
              <p>Acme Co.</p>
            </div>
          </div>
            <div className='block1-3'>
                <p style={{ width: "350px" }}>
                    This team exceeded my expectations! They were punctual and
                    meticulous. My office has looked better. Will use them again!
                </p>
                <p>★★★★★</p>
            </div>
        </div>
        <div className="block1">
            <div className='block1-3'>
                <p style={{ width: "350px" }}>
                    This team exceeded my expectations! They were punctual and
                    meticulous. My office has looked better. Will use them again!
                </p>
                <p>★★★★★</p>
            </div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <img
              src={professionalMan}
              alt="professional man"
              width="60px"
              height="60px"
            />
            <div className="block1-1">
              <p>Brooklyn Simons</p>
              <p>Acme Co.</p>
            </div>
          </div>
        </div>
        <div className="block1">
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <img
              src={professionalMan}
              alt="professional man"
              width="60px"
              height="60px"
            />
            <div className="block1-1">
              <p>Brooklyn Simons</p>
              <p>Acme Co.</p>
            </div>
          </div>
            <div className='block1-3'>
                <p style={{ width: "350px" }}>
                    This team exceeded my expectations! They were punctual and
                    meticulous. My office has looked better. Will use them again!
                </p>
                <p>★★★★★</p>
            </div>
        </div>
        <div className="block1">
            <div className='block1-3'>
                <p style={{ width: "350px" }}>
                    This team exceeded my expectations! They were punctual and
                    meticulous. My office has looked better. Will use them again!
                </p>
                <p >★★★★★</p>
            </div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <img
              src={professionalMan}
              alt="professional man"
              width="60px"
              height="60px"
            />
            <div className="block1-1">
              <p>Brooklyn Simons</p>
              <p>Acme Co.</p>
            </div>
          </div>
        </div>
      </Slider>
    </div>
  );
}
export default OurTestimonial