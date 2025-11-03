import React from 'react'
import "./OurProfessional.css"
import { useNavigate } from 'react-router-dom'
import women from "../public/women-,logo.jpg"
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

const OurProfessional = () => {
    const navigate = useNavigate()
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
    <>
        <div className='ourprofessional'>
            <div className='ourperfessional-1'>
                <h1>Our Professional Services</h1>
            </div>
            <div className='ourperfessional-1-2'>
                <div className='ourperfessional-1-3'>
                    <h3>Scientific Research Staffing</h3>
                </div>
                <div className='ourperfessional-1-3'>
                    <h3>Engineering Talent Solutions</h3>
                </div>
                <div className='ourperfessional-1-3'>
                    <h3>Finance & Accounting Staffing</h3>
                </div>
                <div className='ourperfessional-1-3'>
                    <h3>IT & Software Development Staffing</h3>
                </div>
                <div className='ourperfessional-1-3'>
                <h3>Telecom Industry Staffing</h3>
                </div>
                <div className='ourperfessional-1-3'>
                    <h3>Data Warehousing & Analytics Solutions</h3>
                </div>
                <div className='ourperfessional-1-3'>
                    <h3>ERP (Enterprise Resource Planning) Staffing</h3>
                </div>
                <div className='ourperfessional-1-3'>
                    <h3>CRM (Customer Relationship Management) Staffing</h3>
                </div>
                <div className='ourperfessional-1-3'>
                    <h3>E-commerce Technology Staffing</h3>
                </div>
                <div className='ourperfessional-1-3'>
                    <h3>Next-Gen Tech & Legacy System Support</h3>
                </div>
            </div>
            <div className='ourperfessional-1-4'>
                <button onClick={()=>navigate("/Services")}>Learn More</button>
            </div>
        </div>

        <div className='ourperfessional-1-5'>
            <div className='ourperfessional-1-6'>
                <img src={women} />
            </div>
            <div className='ourperfessional-1-7'>
                <h3>🔐 Women Safety at AlEhsa Softech</h3>
                <p>At <strong>AlEhsa Softech,</strong> we are committed to fostering a <strong>safe and secure environment</strong> for women and children through our flagship innovation — the <strong>Intelligent Disaster Response System (IDRS).</strong> This AI-powered platform is designed to be a <strong>vital lifeline</strong>  in moments of crisis, prioritizing <strong>real-time protection, rapid response, and peace of mind.</strong></p>
                <button>Learn More →</button>
            </div>
        </div>
        <div className="slider-container-1">
  <Slider {...settings}>
    <div>
      <h3 className="slider-item">
        <span className="check-icon">✅</span> Rich Talent Pool – Freshers & Experts
      </h3>
    </div>
    <div>
      <h3 className="slider-item">
        <span className="check-icon">✅</span> Strategic Business Insights
      </h3>
    </div>
    <div>
      <h3 className="slider-item">
        <span className="check-icon">✅</span> Scalable Outsourcing Support
      </h3>
    </div>
    <div>
      <h3 className="slider-item">
        <span className="check-icon">✅</span> Fueling Your Brand's Digital Evolution
      </h3>
    </div>
  </Slider>
</div>
    
    </>
  )
}

export default OurProfessional