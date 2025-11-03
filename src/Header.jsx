import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import "./Header.css";

const Header = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className='body'>
      <div className='body-1'>
        <img src="/logo2.gif" alt="Logo" />
      </div>

      
      <div
        className={`hamburger ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <div className="bar"></div>
        <div className="bar"></div>
        <div className="bar"></div>
      </div>

      
      <div className={`body-2 ${menuOpen ? "active" : ""}`}>
        <ul>
          <div className='body-2-1'>
            <li><Link to="/">Home</Link></li>
            <div className='body-2-2'>
              <li><Link to="/AlehsaSoftechSolutions">Alehsa Softech Solutions</Link></li>
            </div>
          </div>

          <div className='body-2-1'>
            <li><Link to="/Services">Services</Link></li>
            <div className='body-2-2'>
              <li><Link to="/ServicesDetails">Services Details</Link></li>
            </div>
          </div>

          <li><Link to="/ProjectDetails">Project Details</Link></li>

          <div className='body-2-1'>
            <li><Link to="/Blog">Blog</Link></li>
            <div className='body-2-2'>
              <li><Link to="/BlogWithSidebar">Blog With Sidebar</Link></li>
              <li><Link to="/BlogDetails">Blog Details</Link></li>
            </div>
          </div>

          <li><Link to="/AboutUs">About us</Link></li>
          <li><Link to="/Contact">Contact</Link></li>
        </ul>
      </div>

      
      <div className='body-3'>
        <img src="/udyam-2.jpeg" alt="Udyam" />
        <button onClick={() => navigate('/Contact')}>LET'S TALK</button>
      </div>
    </div>
  );
};

export default Header;
