import React from 'react';
import "./ServicesPart4.css";
import women from "../public/women-,logo.jpg"

const ServicesPart4 = () => {
    
  return (
    <div>
        <div className='servicespart4'>
            <div className='servicespart4-1'>
                <div className='servicespart4-2'>
                    <div className='servicespart4-3'>Alehsa Technology Services</div>
                    <div className='servicespart4-4'>Alehsa Technology Services</div>
                </div>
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
    </div>
    
  )
}

export default ServicesPart4