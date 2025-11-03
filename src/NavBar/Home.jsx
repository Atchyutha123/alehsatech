import React from 'react'
import "./Home.css"
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Amazon from "../../public/amazon5.png"
import glob from "../../public/glob4.png"
import black from "../../public/black_dots-removebg-preview.png"
import AutoPlay from '../AutoPlay';
import HomeBody1 from '../HomeBody1';
import HomeBody2 from '../HomeBody2';
import OurMission from '../OurMission';
import OurProfessional from "../OurProfessional"
import HowWeDo from '../HowWeDo';
import OurTestimonial from "../OurTestimonial"
import GetInTouchNow from '../GetInTouchNow';
import Certificate from '../Certificate';


const Home = () => {
  return (
    <>
      <div className='block'>
        <div className='block-1'>
          <div className='block-1-2'>
            <img src={Amazon} />
          </div>
          <div className='block-1-3'>
            <h4>iDRS & iRS - ALL about safety</h4>
          </div>
          <div className='block-1-4'>
            <img src={glob} />
          </div>
        </div>
        <div className='block-1-5'>
          <p>Experience The Future</p>
          <img src={black} />
        </div>
      </div>
      <AutoPlay />
      <HomeBody1 />
      <HomeBody2 />
      <OurMission />
      <OurProfessional />
      <HowWeDo />
      <OurTestimonial />
      <GetInTouchNow />
      <Certificate />
    </>  
  )
}

export default Home