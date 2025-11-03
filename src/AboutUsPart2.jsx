import React from 'react';
import "./AboutUsPart2.css";
import achievement from "../public/Achivements.jpg";
import { Link } from 'react-router-dom';
import mobile from "../public/mobileapp.jpg";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import hitec from "../public/hitech.jpg";
import utility from "../public/Utility.jpg"

const AboutUsPart2 = () => {
  return (
    <>
        <div className='aboutuspart2-1'>
            <div className='aboutuspart2-1-1'>
                <div className='aboutuspart2-1-2'>
                    <p>Awards & Recognition</p>
                    <h2>Achievements</h2>
                </div>
                <div className='aboutuspart2-1-3'>
                    <div className='aboutuspart2-1-4'>
                        <img src={achievement} />
                    </div>
                    <div className='aboutuspart2-1-5'>
                        <div className='aboutuspart2-1-6'>
                            <div>
                                <Link to="/ServicesDetails"><span>➤</span></Link>
                            </div>
                            <div>
                                <h3><Link to="/ServicesDetails">Streamlined Business Operations Through End-to-End Automation</Link></h3>
                            </div>
                        </div>

                        <div className='aboutuspart2-1-6'>
                            <div>
                                <Link to="/ServicesDetails"><span>➤</span></Link>
                            </div>
                            <div>
                                <h3><Link to="/ServicesDetails">Enabled Real-Time Decision Making with Advanced Data Analytics</Link></h3>
                            </div>
                        </div>

                        <div className='aboutuspart2-1-6'>
                            <div>
                                <Link to="/ServicesDetails"><span>➤</span></Link>
                            </div>
                            <div>
                                <h3><Link to="/ServicesDetails">Secured Digital Infrastructure Using Next-Gen Cybersecurity Solutions</Link></h3>
                            </div>
                        </div>

                        <div className='aboutuspart2-1-6'>
                            <div>
                                <Link to="/ServicesDetails"><span>➤</span></Link>
                            </div>
                            <div>
                                <h3><Link to="/ServicesDetails">Accelerated IoT Integration for Smart Enterprise Transformation</Link></h3>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div> 

        <div className='aboutuspart2-2'>
            <div className='aboutuspart2-2-1'>
                <div className='aboutuspart2-2-2'>
                    <h1>Our Clients</h1>
                </div>
                <div className='aboutuspart2-2-3'>
                    <div className='aboutuspart2-2-4'>
                        <div className='aboutuspart2-2-5'>
                            <img src={mobile} />
                        </div>
                        <div className='aboutuspart2-2-6'>
                            <div>
                                <h5>Mobile Apps</h5>
                                <p>Smart Mobility</p>
                            </div>
                            <div className='aboutuspart2-2-7'>
                                <div className="social-icons">
                                    
                                        <a href="https://facebook.com" target="_blank" rel="noreferrer">
                                            <FaFacebookF />
                                        </a>
                                        <a href="https://instagram.com" target="_blank" rel="noreferrer">
                                            <FaInstagram />
                                        </a>
                                        <a href="https://twitter.com" target="_blank" rel="noreferrer">
                                            <FaTwitter />
                                        </a>
                                        <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                                            <FaLinkedinIn />
                                        </a>
                                    <span>🔗</span>    
                                </div>
                            </div>
                        </div>
                        
                    </div>

                    <div className='aboutuspart2-2-4'>
                        <div className='aboutuspart2-2-5'>
                            <img src={hitec} />
                        </div>
                        <div className='aboutuspart2-2-6'>
                            <div>
                                <h5>Hi-TECH</h5>
                                <p>Innovative Solutions</p>
                            </div>
                            <div className='aboutuspart2-2-7'>
                                <div className="social-icons">
                                    
                                        <a href="https://facebook.com" target="_blank" rel="noreferrer">
                                            <FaFacebookF />
                                        </a>
                                        <a href="https://instagram.com" target="_blank" rel="noreferrer">
                                            <FaInstagram />
                                        </a>
                                        <a href="https://twitter.com" target="_blank" rel="noreferrer">
                                            <FaTwitter />
                                        </a>
                                        <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                                            <FaLinkedinIn />
                                        </a>
                                    <span>🔗</span>    
                                </div>
                            </div>
                        </div>
                        
                    </div>

                    <div className='aboutuspart2-2-4'>
                        <div className='aboutuspart2-2-5'>
                            <img src={utility} />
                        </div>
                        <div className='aboutuspart2-2-6'>
                            <div>
                                <h5>UNILITY</h5>
                                <p>Essential Services</p>
                            </div>
                            <div className='aboutuspart2-2-7'>
                                <div className="social-icons">
                                    
                                        <a href="https://facebook.com" target="_blank" rel="noreferrer">
                                            <FaFacebookF />
                                        </a>
                                        <a href="https://instagram.com" target="_blank" rel="noreferrer">
                                            <FaInstagram />
                                        </a>
                                        <a href="https://twitter.com" target="_blank" rel="noreferrer">
                                            <FaTwitter />
                                        </a>
                                        <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                                            <FaLinkedinIn />
                                        </a>
                                    <span>🔗</span>    
                                </div>
                            </div>
                        </div>
                        
                    </div>
                </div>
            </div>
        </div>   
    </>    
  )
}

export default AboutUsPart2