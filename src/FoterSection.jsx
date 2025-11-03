import React, { useState } from 'react'
import iso2 from "../public/iso2-Do5zKAph.png"
import iso6 from "../public/iso6-BfqXClOv.png"
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import { Link } from 'react-router-dom';
import "./FoterSection.css"



const FoterSection = () => {
    const [Email,setEmail] = useState({
        EnterEmailAddress:"",
    });

    const HandleData = (e)=>{
        const {name,value} = e.target;
        setEmail({...Email,[name]:value});
    }
  return (
    <div className='footersection'>
        <div className='footersection-1'>
            <div className='footersection-1-2'>
                <h1>Alehsa Softech Pvt <br /> Ltd.</h1>
                <p>Phasellus ultricies aliquam volutpat ullamcorper laoreet neque, a lacinia curabitur lacinia mollis</p>
                <div className='footersection-1-3'>
                    <div className='footersection-1-4'>
                        <img src={iso2} />
                    </div>
                    <div className='footersection-1-5'>
                        <img src={iso6} />
                    </div>
                </div>
                <div className='footersection-1-9'>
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
                    </div>
                </div>    
            </div>
                
                <div className='footersection-1-6'>
                    <h3>Quic Links</h3>
                    <div className='footersection-1-7'>
                        <ul>
                            <div>
                                <li><Link to="/AlehsaSoftechSolutions">→ Alehsa Softech</Link></li>
                            </div>
                            <div>
                                <li><Link to="/Services">→ Our Services</Link></li>
                            </div>
                            <div>
                                <li><Link to="/Blog">→ Our Blog</Link></li>
                            </div>
                            <div>
                                <li><Link to="/Contact">→ Contact Us</Link></li>
                            </div>
                        </ul>
                    </div>    
                </div>
                

                <div className='footersection-1-8'>
                    <h3>Contact Us</h3>
                    <p>B1-49, Huda colony, Chanda <br /> Nagar,Hyd-500050</p>
                    <p>HRIndia@alehsatech.com</p>
                    <p>Phone Call:</p>
                    <p>+91 7995513311</p>

                </div>

                <div className='footersection-1-10'>
                    <h3>Newsletter</h3>
                    <p>Sign up to seargin weekly newsletter <br /> to get the latest updates.</p>
                    <input type="email" name='EnterEmailAddress' value={Email.EnterEmailAddress} placeholder='Enter Email Address' onChange={HandleData} />
                </div>
                
                
        </div>
    </div>
  )
}

export default FoterSection