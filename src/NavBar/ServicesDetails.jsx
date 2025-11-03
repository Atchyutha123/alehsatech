import React from 'react';
import "./ServicesDetails.css";
import { Link } from 'react-router-dom';
import project22 from "../../public/project22.avif";
import cmc from "../../public/cms-pic.webp"

const ServicesDetails = () => {
  return (
    <div>
      <div className='services'>
        <h1>Services Details</h1>
        <div className='services-1'>
          <ol>
            <li><Link to="/">Home</Link></li>
            <span style={{color:'white', fontSize:"20px"}}>/</span>
            <li><Link to="/ServicesDetails">Services Details</Link></li>
          </ol>
        </div>
      </div>

      <div className='Servicesdetails-2'>
        <div className='Servicesdetails-2-1'>
          <div className='servicesdetails-2-2'>
            <div className='servicesdetails-2-3'>
              <h2>Professional Services – Staff Augmentation</h2>
              <ul>
                <li><Link href="#"><span>Scientific Research Staffing</span><span><i className="bi bi-arrow-right"></i></span></Link></li>
                <li><Link href="#" aria-label="Click to visit service details"><span>Engineering Talent Solutions</span><span><i className="bi bi-arrow-right"></i></span></Link></li>
                <li><Link href="#" aria-label="Click to visit service details"><span>Finance &amp; Accounting Staffing</span><span><i className="bi bi-arrow-right"></i></span></Link></li>
                <li><Link href="#" aria-label="Click to visit service details"><span>IT &amp; Software Development Staffing</span><span><i className="bi bi-arrow-right"></i></span></Link></li>
                <li><Link href="#" aria-label="Click to visit service details"><span>Telecom Industry Staffing</span><span><i className="bi bi-arrow-right"></i></span></Link></li>
                <li><Link href="#" aria-label="Click to visit service details"><span>Data Warehousing &amp; Analytics Solutions</span><span><i className="bi bi-arrow-right"></i></span></Link></li>
                <li><Link href="#" aria-label="Click to visit service details"><span>ERP (Enterprise Resource Planning) Staffing</span><span><i className="bi bi-arrow-right"></i></span></Link></li>
                <li><Link href="#" aria-label="Click to visit service details"><span>CRM (Customer Relationship Management) Staffing</span><span><i className="bi bi-arrow-right"></i></span></Link></li>
                <li><Link href="#" aria-label="Click to visit service details"><span>E-commerce Technology Staffing</span><span><i className="bi bi-arrow-right"></i></span></Link></li>
                <li><Link href="#" aria-label="Click to visit service details"><span>CRM (Customer Relationship Management) Staffing</span><span><i className="bi bi-arrow-right"></i></span></Link></li>
                <li><Link href="#" aria-label="Click to visit service details"><span>CRM (Customer Relationship Management) Staffing</span><span><i className="bi bi-arrow-right"></i></span></Link></li>
                <li><Link href="#" aria-label="Click to visit service details"><span>Next-Gen Tech &amp; Legacy System Support</span><span><i className="bi bi-arrow-right"></i></span></Link></li>
              </ul>
            </div>
            <div className='servicesdetails-2-4'>
              <h2>Need Any Help?</h2>
              <p>Need Any Help, Call Us 24/7 For Support</p>
              <div className='servicesdetails-2-5'>
                <ul>
                  <li>
                    <div className='servicesdetails-2-6'>
                      <span className="cs_iconbox_icon cs_center cs_radius_50"><i className="bi bi-telephone-fill"></i></span>
                      <div>
                        <p>Call Us</p><Link href="tel:+2869852156" aria-label="Click to make a call">+286 985 2156</Link>
                      </div>
                    </div>
                  </li>
                  <li>
                    <div className='servicesdetails-2-6'>
                      <span className="cs_iconbox_icon cs_center cs_radius_50"><i className="bi bi-envelope-fill"></i></span>
                      <div>
                        <p>Mail Us</p><Link href="mailTo:info@example.com" aria-label="Send mail link">info@Alehsatech.com</Link>
                      </div>
                    </div>
                  </li>
                  <li>
                    <div className='servicesdetails-2-6'>
                      <span className="cs_iconbox_icon cs_center cs_radius_50"><i className="bi bi-geo-alt-fill"></i></span>
                      <div>
                        <p>Office Address</p>
                        <p>B1-49, Huda Colony, Chanda Nagar. Hyd-500050</p>
                      </div>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
            
          </div>
          <div className='servicesdetails-2-8'>
            <div className='servicesdetails-2-7'>
              <img src={project22} />
            </div>
            <div className='servicesdetails-2-9'>
              <h2>Content Management System</h2>
              <p>AlEhsa Softech is a trusted global technology and consulting firm, delivering innovative solutions across industries through strategic advisory, professional services, and outsourcing. Headquartered in Hyderabad, India, with a presence in Bangalore, we empower organizations to achieve excellence through our core service areas</p>
            </div>
            <div className='servicesdetails-2-10'>
              <div className='servicesdetails-2-11'>
                <img src={cmc}/>
              </div>
              <div className='servicesdetails-2-12'>
                <h3>Project-Based Outsourcing</h3>
                <p>Our outsourcing model is built for agility and scale. We provide:</p>
                <ul>
                  <li> Application Management Services (AMS)</li>
                  <li>Outsourced Program Management</li>
                  <li>Technology Standardization</li>
                  <li>Offshore Development Centre (ODC) Services</li>
                </ul>
                <p>Whether you need scalable teams or end-to-end project delivery, AlEhsa Softech delivers reliable, flexible, and results-driven solutions.</p>
              </div>
            </div>
            <div>
              <p>We provide comprehensive staffing services across industries like scientific research, engineering, finance, and IT.</p>
              <p>Our expertise covers both legacy systems and emerging technologies.
                  From teleom to e-commerce, ERP to data warehousing — we deliver the right talent for every need.</p>
            </div>
            <div>
               <h2>4 Simple Steps to Process</h2>
              <p>We understand your unique needs through strategic consultation. Then, we deploy expert professionals or dedicated teams tailored to your goals. Finally, we deliver scalable, results-driven solutions—on time and with excellence.</p>
            </div>
            <div className='servicesdetails-2-13'>
              <div className='servicesdetails-2-14'>
                <span>01</span>
                <div>
                  <h3>Content Creation:</h3>
                  <p>We gather client requirements to craft targeted, industry-specific content. Our experts ensure clarity, relevance, and alignment with business goals.</p>
                </div>
              </div>

              <div className='servicesdetails-2-14'>
                <span>02</span>
                <div>
                  <h3>Content Review and Editing:</h3>
                  <p>Each piece is thoroughly reviewed for accuracy, tone, and consistency. We refine language and structure to ensure professional, polished delivery.</p>
                </div>
              </div>

              <div className='servicesdetails-2-14'>
                <span>03</span>
                <div>
                  <h3>Media Management:</h3>
                  <p>We handle all supporting media—from graphics to documents—with precision. Organized, version-controlled assets are maintained for easy access and updates.</p>
                </div>
              </div>

              <div className='servicesdetails-2-14'>
                <span>04</span>
                <div>
                  <h3>Content Organization:</h3>
                  <p>Content is logically categorized and structured for seamless presentation. We ensure it’s easily navigable across platforms and user touchpoints.</p>
                </div>
              </div>
            </div>
          </div>    
        </div>
        
      </div>
    </div>
  )
}

export default ServicesDetails