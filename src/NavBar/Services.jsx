import React from 'react';
import { Link } from 'react-router-dom';
import "./Services.css";
import srtechnology from "../../public/Sr-Technology.png";
import arrow from "../../public/arrow_right.svg";
import service from "../../public/service_card_shape.svg";
import sr from "../../public/Sr-Applications.png";
import srb from "../../public/Sr-Bussiness operation.png";
import src from "../../public/Sr-consulting.png";
import srp from "../../public/Sr-Product.png";
import srd from "../../public/Sr-Digital.png";
import srbu from "../../public/Sr-Bussiness.png";
import srs from "../../public/Sr-seo.png";
import SliderinServices from '../SliderinServices';
import ServicesPart2 from '../ServicesPart2';
import ServicesPart3 from '../ServicesPart3';
import ServicesPart4 from '../ServicesPart4';


const Services = () => {
  return (
    <div>
      <div className='services'>
        <h1>Services</h1>
        <div className='services-1'>
          <ol>
            <li><Link to="/">Home</Link></li>
            <span style={{color:'white', fontSize:"20px"}}>/</span>
            <li><Link to="/Services">Services</Link></li>
          </ol>
        </div>
      </div>

      <div className='services-2'>
          <h3>All - Services</h3>
          <div className='services-2-1'>
            <div  className='services-2-3'>
              <div className='services-2-2'>
                <span>
                  <img src={srtechnology} />
                </span>
                <div className='services-2-4'>
                  <h2>Scientific Research Staffing </h2>
                  <p>Specialized staffing solutions that connect organizations with top scientific talent for research and innovation projects.</p>
                  <span>
                    <Link to="/ServicesDetails"><img src={arrow}/></Link>
                  </span>  
                </div>  
              </div>
            </div>

            <div  className='services-2-3'>
              <div className='services-2-2'>
                <span>
                  <img src={sr} />
                </span>
                <div className='services-2-4'>
                  <h2>Engineering Talent Solutions</h2>
                  <p>End-to-end engineering staffing services to source, place, and manage skilled engineers across all domains.</p>
                  <span>
                    <Link to="/ServicesDetails"><img src={arrow}/></Link>
                  </span>  
                </div>  
              </div>
            </div>

            <div  className='services-2-3'>
              <div className='services-2-2'>
                <span>
                  <img src={srb} />
                </span>
                <div className='services-2-4'>
                  <h2>It & Software Devlopment Staffing</h2>
                  <p>Custom IT staffing for software developers, testers, DevOps, and project managers to drive digital initiatives.</p>
                  <span>
                    <Link to="/ServicesDetails"><img src={arrow}/></Link>
                  </span>  
                </div>  
              </div>
            </div>

            <div  className='services-2-3'>
              <div className='services-2-2'>
                <span>
                  <img src={src} />
                </span>
                <div className='services-2-4'>
                  <h2>Telecom Industry Staffing</h2>
                  <p>Expert recruitment for telecom roles such as network engineers, VoIP experts, and wireless technology specialists.</p>
                  <span>
                    <Link to="/ServicesDetails"><img src={arrow}/></Link>
                  </span>  
                </div>  
              </div>
            </div>

            <div  className='services-2-3'>
              <div className='services-2-2'>
                <span>
                  <img src={src} />
                </span>
                <div className='services-2-4'>
                  <h2>Data Ware Housing & Analytics Solutions</h2>
                  <p>Comprehensive data staffing and consulting to support ETL, data lakes, analytics, and business intelligence projects.</p>
                  <span>
                    <Link to="/ServicesDetails"><img src={arrow}/></Link>
                  </span>  
                </div>  
              </div>
            </div>

            <div  className='services-2-3'>
              <div className='services-2-2'>
                <span>
                  <img src={srp} />
                </span>
                <div className='services-2-4'>
                  <h2>ERP (Enterprise Resource Planning) Staffing</h2>
                  <p>Staffing professionals skilled in SAP, Oracle, and other ERP platforms to ensure seamless integration and support.</p>
                  <span>
                    <Link to="/ServicesDetails"><img src={arrow}/></Link>
                  </span>  
                </div>  
              </div>
            </div>

            <div  className='services-2-3'>
              <div className='services-2-2'>
                <span>
                  <img src={srd} />
                </span>
                <div className='services-2-4'>
                  <h2>CMR (Custmer Relationship Management) Staffing</h2>
                  <p>Hire top CRM specialists for platforms like Salesforce, HubSpot, and Zoho to improve customer experience.</p>
                  <span>
                    <Link to="/ServicesDetails"><img src={arrow}/></Link>
                  </span>  
                </div>  
              </div>
            </div>

            <div  className='services-2-3'>
              <div className='services-2-2'>
                <span>
                  <img src={srbu} />
                </span>
                <div className='services-2-4'>
                  <h2>E-Commerce Technology Staffing</h2>
                  <p>End-to-end staffing solutions for e-commerce platforms, including developers, UX designers, and support teams.</p>
                  <span>
                    <Link to="/ServicesDetails"><img src={arrow}/></Link>
                  </span>  
                </div>  
              </div>
            </div>

            <div  className='services-2-3'>
              <div className='services-2-2'>
                <span>
                  <img src={srs} />
                </span>
                <div className='services-2-4'>
                  <h2>Next-Gen Tech & Legacy System Support</h2>
                  <p>Bridge the gap between emerging technologies and legacy systems with versatile technical support staffing.</p>
                  <span>
                    <Link to="/ServicesDetails"><img src={arrow}/></Link>
                  </span>  
                </div>  
              </div>
            </div>
          </div>
      </div>
      <SliderinServices />
      <ServicesPart2 />
      <ServicesPart3 />
      <ServicesPart4 />
    </div>
  )
}

export default Services;