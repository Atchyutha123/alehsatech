import React from 'react';
import "./AlehsaSoftechPart1.css";
import itservices from "../public/IT-Service.jpg";
import { Link } from 'react-router-dom';
import achievement from "../public/Achivements.jpg";

const AlehsaSoftechPart1 = () => {
  return (
    <div>
        <div className='alehsasoftechpart1'>
            <div className='alehsasoftechpart1-1'>
                <div className='alehsasoftechpart1-2'>
                    <img src={itservices} />
                </div>
                <div className='alehsasoftechpart1-3'>
                    <h5>What We Do</h5>
                    <h3>Alehas Services Problems and Their Best Solutions</h3>
                    <p>In order to scale new customer acquisition</p>
                    <div className='alehsasoftechpart1-7'>
                        <div className='alehsasoftechpart1-4'>
                            <h3>Our Mission</h3>
                            <p>Empowering brands through innovation and strategic vision</p>
                        </div>
                        <div className='alehsasoftechpart1-4'>
                            <h3>Our Vision</h3>
                            <p>Shaping the future of branding with creativity and strategy</p>
                        </div>
                    </div>
                    
                    <div className='alehsasoftechpart1-6'>
                        <Link to="/AboutUs">About More</Link>
                    </div>
                </div>
            </div>
        </div>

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
    </div>
  )
}

export default AlehsaSoftechPart1