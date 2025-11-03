import React from 'react';
import { Link } from 'react-router-dom';
import "./ProjectDetails.css";
import blog from "../../public/blog00.jpg";
import ProjectDetailspart1 from '../ProjectDetailspart1';

const ProjectDetails = () => {
  return (
    <div>
      <div className='projectdetails'>
        <h1>Project Details</h1>
        <div className="projectdetails-1">
          <ol>
            <li><Link to="/">Home</Link></li>
            <span style={{color:'white', fontSize:"20px"}}>/</span>
            <li><Link to="/ProjectDetails">Projrct Details</Link></li>
          </ol>
        </div>
      </div>
      <div className='projectdetails-1-2'>
        <img src={blog} />
      </div>
      <div className='projectdetails-1-3'>
        <h3>Innovative Projects Delivered Across Diverse Sectors</h3>
      </div>
      <ProjectDetailspart1 />
    </div>
  )
}

export default ProjectDetails