import React from 'react';
import "./AboutUs.css";
import { Link } from 'react-router-dom';
import about from "../../public/aboutpage.jpg"
import AboutUsPart1 from '../AboutUsPart1';
import AboutUsPart2 from '../AboutUsPart2';

const AboutUs = () => {
  return (
    <div>
      <div className='aboutUs'>
        <h1>About Us</h1>
        <div className="aboutUs-1">
          <ol>
            <li><Link to="/">Home</Link></li>
            <span style={{color:'white', fontSize:"20px"}}>/</span>
            <li><Link to="/AboutUs">About Us</Link></li>
          </ol>
        </div>
      </div>
      <div className='aboutUs-2-3'>
        <div className='aboutUs-2'>
          <div className='aboutUs-2-1'>
            <img src={about} />
          </div>
          <div className='aboutUs-2-2'>
            <p> <strong>At AlEhsa</strong>, we are driven by a clear and powerful mission — to design, develop, and deliver innovative safety and security solutions that are accessible to every individual, empowering them to feel safe and protected in every moment.</p>
            <div className='aboutUs-2-4'>
              <p>Our passionate team of professionals is committed to building exceptional <strong>iDRS & iDR products</strong>, powered by advanced Artificial Intelligence technologies. Every solution we create is crafted to address real-world challenges and tailored to meet our users’ unique needs.</p>
            </div>
          </div>
        </div>  
      </div>

      <div className='aboutUs-3'>
        <div className='aboutUs3-1'>
          <p>At AlEhsa Softech, we believe that innovation and purpose-driven technology can shape a safer and more connected world.</p>
          <p>Founded in 2023, our journey began with a bold vision: to redefine safety and security through intelligent, accessible solutions. What started as an idea has grown into a passionate team committed to empowering individuals and communities through cutting-edge safety technology.</p>
        </div>
      </div>

      <div className='aboutUs-4'>
        <div className='aboutUs-4-1'>
          <h4>Our Mission</h4>
          <p>We are on a mission to become the trusted leader in safety and security solutions—delivering growth, value, and lasting impact for our users and the communities we serve.</p>
        </div>
      </div>

      <AboutUsPart1 />
      <AboutUsPart2 />
    </div>
  )
}

export default AboutUs