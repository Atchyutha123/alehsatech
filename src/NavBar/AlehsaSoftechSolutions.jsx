import React from 'react';
import { Link } from 'react-router-dom';
import "./AlehsaSoftech.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import reliance from "../../public/Reliance-jio.png";
import eruvaka from "../../public/eruvaka.png";
import brand from "../../public/brand_10.svg";
import algo from "../../public/algo.png";
import borqs from "../../public/borqs.jpg"
import AlehsaSoftechPart1 from '../AlehsaSoftechPart1';
import AlehsaSoftechPart2 from '../AlehsaSoftechPart2';
import AlehsaSoftechpart3 from '../AlehsaSoftechpart3';

const AlehsaSoftechSolutions = () => {
  const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    speed: 2000,
    autoplaySpeed: 2000,
    cssEase: "linear"
  };
  return (
    <div>
        <div className='alehsa'>
          <div className='alehsa-1'>
            <div className='alehsa-1-1'>
              <h5>BEST STARTUP SERVICE PROVIDER OF THE YEAR</h5>
              <h1>We Are a Fast Growing Creative Startup</h1>
              <p>Our experience with Creative Agency has been fantastic. They understood our goals and delivered a comprehensive marketing strategy that has improved our brand visibility and engagement. Their team is talented, professional, and a pleasure</p>
              <div className='alehsa-1-2'>
                <Link to="/Services">View All Services</Link>
              </div>
            </div>
          </div>
        </div>

        <div className='alehsa-2'>
          <div className='alehsa-2-1'>
              <div className="slider-container-4">
                <Slider {...settings}>
                  <div>
                    <h3><img src={reliance}/></h3>
                  </div>
                  <div>
                    <h3><img src={eruvaka} /></h3>
                  </div>
                  <div>
                    <h3><img src={brand} /></h3>
                  </div>
                  <div>
                    <h3><img src={algo} /></h3>
                  </div>
                  <div>
                    <h3><img src={borqs} /></h3>
                  </div>
                </Slider>
             </div>
          </div>
        </div>
        <AlehsaSoftechPart1 />
        <AlehsaSoftechPart2 />
        <AlehsaSoftechpart3 />
    </div>
  )
}

export default AlehsaSoftechSolutions