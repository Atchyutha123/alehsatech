import React from 'react';
import "./ProjectDetailsPart1.css";
import Project4 from "../public/Project 4.jpg";
import Project2 from "../public/Project 2.jpg";
import project6 from "../public/Project 6.jpg";
import Project1 from "../public/Project 1.jpg";
import Project3 from "../public/Project 3.jpg";

const ProjectDetailspart1 = () => {
  return (
    <div className='projectdetailspart'>
        <div className='projectdetailspart-1'>
            <div className='projectdetailspart-1-2'>
                <h4>➤ Telecommunication</h4>
                <p>• We deliver scalable telecom solutions to enhance connectivity, automate network management, and improve customer engagement. Our technology helps telecom providers adapt to 5G, IoT, and data-driven operations efficiently.</p>
            </div>
            <div className='projectdetailspart-1-3'>
                <img src={Project4} />
            </div>
        </div>
        <div className='projectdetailspart-1'>
            <div className='projectdetailspart-1-3'>
                <img src={Project2} />
            </div>
            <div className='projectdetailspart-1-2'>
                <h4>➤ Wholesale & Retail</h4>
                <p>• Revolutionize your supply chain and customer experience with retail technology solutions. From inventory management to point-of-sale systems and customer insights, we help you thrive in a competitive market.</p>
            </div>
        </div>
        <div className='projectdetailspart-1'>
            <div className='projectdetailspart-1-2'>
                <h4>➤ Hi-Tech</h4>
                <p>• Partnering with innovation-driven companies, we build next-gen software, AI integrations, and IoT platforms. Our solutions accelerate product development and ensure high performance and security.</p>
            </div>
            <div className='projectdetailspart-1-3'>
                <img src={project6} />
            </div>
        </div>
        <div className='projectdetailspart-1'>
            <div className='projectdetailspart-1-3'>
                <img src={Project4} />
            </div>
            <div className='projectdetailspart-1-2'>
                <h4>➤ Logistics & Travels</h4>
                <p>• Optimize operations with real-time tracking, fleet management, and smart booking engines. We bring digital agility to logistics and travel businesses, reducing delays and improving customer satisfaction.</p>
            </div>
        </div> 
        <div className='projectdetailspart-1'>
            <div className='projectdetailspart-1-2'>
                <h4>➤ Utility</h4>
                <p>• Empowering energy and utility providers with digital billing, smart metering, and asset management tools. Our solutions drive operational efficiency and support sustainable practices.</p>
            </div>
            <div className='projectdetailspart-1-3'>
                <img src={Project1} />
            </div>
        </div> 
        <div className='projectdetailspart-1'>
            <div className='projectdetailspart-1-3'>
                <img src={Project3} />
            </div>
            <div className='projectdetailspart-1-2'>
                <h4>➤ Mobile Apps</h4>
                <p>• From concept to deployment, we create intuitive, secure, and scalable mobile apps tailored to your business goals. Our apps offer seamless user experience and integrate with web or enterprise systems.</p>
            </div>
        </div>

        <div className='projectdetailspart-1-5'>
            <h3>The Challenge of Project</h3>
            <p>• Turpis odio nascetur vel suscipit proin vestibulum bibendum tempor. Curabitur aliquam sociis risus parturient faucibus ornare magnis nascetur mauris, bibendum convallis vestibulum purus tincidunt eleifend litora. Leo magnis egestas conubia fringilla justo platea pharetra cubilia phasellus hac tristique proin, eget nascetur fermentum lacus mi arcu habitant facilisis odio eleifend vitae. Dignissim nostra hendrerit suscipit platea condimentumporttitor.</p>
        </div>  
    </div>
  )
}

export default ProjectDetailspart1