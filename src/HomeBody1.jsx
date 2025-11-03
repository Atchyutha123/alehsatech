import React from 'react'
import aboutit from "../public/About IT.jpg"
import ecart from "../public/E-name.png"
import "./Homebody1.css"
import hero from "../public/hero1.png"
import { useNavigate } from 'react-router-dom'

const HomeBody1 = () => {
    const navigate = useNavigate()
  return (
    <>
        <div className='homebody'>
            <div className='homebody-1'>
                <div className='homebody-1-2'>
                    <h1>Welcome to <span>Al</span><img src={ecart} />hsa</h1>
                    <p>At AlEhsa, we are driven by a clear and powerful mission —to design, develop, and deliver innovative safety and security solutions that are accessible to every individual, empowering them to feel safe and protected in every moment.</p>
                    <p>Our passionate team of professionals is committed to building exceptional iDRS & IDR products, powered by advanced Artificial Intelligence technologies. Every solution we create is crafted to address real-world challenges and tailored to meet our users’ unique needs.</p>
                    <button onClick={() => navigate('/AboutUs')}>About Us</button>
                </div>
                <div className='homebody-1-3'>
                    <img src={aboutit} />
                </div>
            </div>
        </div>
        <div className='homebody-2'>
            <div className='homebody-2-1'>
                <img src={hero} />
            </div>
            <div className='homebody-2-2'>
                <h1>Our Vision at <span>AlEhsa Softech</span></h1>
                <p>At AlEhsa Softech, our vision is to transform the global safety and security landscape through intelligent, AI-powered solutions that empower people and communities to live confidently and securely.</p>
                <h3>We envision a future where:</h3>
                <ul>
                    <li>Innovative safety technologies are seamlessly woven into everyday life, offering unmatched protection and peace of mind</li>
                    <li> Market leadership is achieved through strategic collaboration, a relentless focus on customer needs, and continuous technological advancement</li>
                    <li>Access to safety solutions is equitable, reaching underserved and vulnerable communities across the globe</li>
                    <li>A thriving culture of innovation, inclusion, and sustainability attracts top-tier talent and drives meaningful progress</li>
                    <li>Customer trust and loyalty are earned through transparent communication, responsive support, and exceptional experiences</li>
                </ul>
                <p>        By staying true to our values and relentlessly pursuing this vision, <span>we aim to build a safer, smarter, and more compassionate world—one solution at a time</span></p>
                <button onClick={() => navigate('/AboutUs')}>LET'S TALK</button>
            </div>
        </div>
    </>
    
  )
}

export default HomeBody1