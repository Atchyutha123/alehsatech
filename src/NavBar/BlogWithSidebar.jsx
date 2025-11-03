import React from 'react';
import "./BlogWithSidebar.css";
import { Link } from 'react-router-dom';
import blog111 from "../../public/blog111.jpg";
import blog112 from "../../public/blog112.png";
import blog113 from "../../public/blog113.avif";
import cke from "../../public/ckefz0soy3kdrnhlqrgy.jpg";
import bus from "../../public/bsu4jxnpyzqgn1wnedjo.jpg";

const BlogWithSidebar = () => {
  return (
    <div>
      <div className='blog'>
        <h1>Blog Sidebar</h1>
        <div className="blog-1">
          <ol>
            <li><Link to="/">Home</Link></li>
            <span style={{color:'white', fontSize:"20px"}}>/</span>
            <li><Link to="/BlogWithSidebar">Blog Sidebar</Link></li>
          </ol>
        </div>
      </div>

      <div className='blogdetails-2'>
        <div className='blogdetails-2-1'>
          <div className='blogdetails-2-2'>
            <div className='blogdetails-2-3'>
              <h4>Search</h4>
              <span>_ _ _______</span>
              <div>
                <input type="search" name="" />
              </div>
            </div>
            <div className='blogdetails-2-4'>
              <h4>Services</h4>
              <span>_ _ _______</span>
              <div className='blogdetails-2-5'>
                <ul>
                  <li>
                    <Link href="#"><span>Telecommunication</span> <span> (7)</span></Link>
                  </li>
                  <li>
                    <Link href="#"><span>Wholesale &amp; Retail</span> <span> (4)</span></Link>
                  </li>
                  <li>
                    <Link href="#"><span>Hi-Tech</span> <span> (5)</span></Link>
                  </li>
                  <li>
                    <Link href="#"><span>Logistics &amp; Travels</span> <span> (3)</span></Link>
                  </li>
                  <li>
                    <Link href="#"><span>Mobile Apps</span> <span> (6)</span></Link>
                  </li>
                </ul>
              </div>
              <div className='blogdetails-2-6'>
                <h4>Recent Posts</h4>
                <span>_ _ ____</span>
                <div className='blogdetails-2-7'>
                  <div>
                    <img src={blog111} />
                  </div>
                  <div>
                    <h3><Link href="#">Technology Operations &amp; Applications Services</Link></h3>
                  </div>
                </div>
                <div className='blogdetails-2-7'>
                  <div>
                    <img src={blog112} />
                  </div>
                  <div>
                    <h3><Link href="#">Analytics &amp; Business Operations Services</Link></h3>
                  </div>
                </div>
                <div className='blogdetails-2-7'>
                  <div>
                    <img src={blog113} />
                  </div>
                  <div>
                    <h3><Link href="#">Consulting &amp; Digital Strategy Services </Link></h3>
                  </div>
                </div>
              </div> 
            </div>
            <div className='blagdetails-2-8'>
              <h4>Tags</h4>
              <span>_ _ ___</span>
              <div className='blogdetails-2-9'>
                <Link href="#">Technology</Link>
                <Link href="#">Analytics</Link>
                <Link href="#">Business Operations</Link>
                <Link href="#">Consulting</Link>
                <Link href="#">Digital Strategy</Link>
                <Link href="#">Telecommunications</Link>
              </div>
            </div>
          </div>
          <div className='blogdetails-2-10'>
            <div className='blogdetails-2-11'>
              <div className='blogdetails-2-12'>
                <img src={cke} />
              </div>
              <div className='blogdetails-2-13'>
                <div>
                  <p> <span>o</span> By Admin</p>
                </div>
                <div>
                  <p><span>o</span> Comments</p>
                </div>
              </div>
              <div className='blogdetails-2-14'>
                <h2>Blog of the Managment</h2>
                <p>IT companies offer a wide range of services, broadly categorized into software development, IT consulting, infrastructure services, cybersecurity, and cloud services, among others. These services help businesses leverage technology for various needs, including improving efficiency, enhancing security, and driving innovation.</p>
              </div>
              <div className='blogdetails-2-15'>
                <Link to="/BlogWithSidebar">Read More</Link>
              </div>
            </div>
            <div className='blogdetails-2-11'>
              <div className='blogdetails-2-12'>
                <img src={bus} />
              </div>
              <div className='blogdetails-2-13'>
                <div>
                  <p> <span>o</span> By Admin</p>
                </div>
                <div>
                  <p><span>o</span> Comments</p>
                </div>
              </div>
              <div className='blogdetails-2-14'>
                <h2>Analytics & Businees Operations</h2>
                <p>Analytics & Business Operations work hand in hand to drive strategic growth and efficiency. Analytics transforms raw data into actionable insights that inform smarter decisions and uncover new opportunities. Business operations leverage these insights to streamline processes, improve resource management, and enhance overall performance. Together, they create a data-driven culture that reduces waste, increases agility, and boosts profitability. This synergy empowers businesses to operate intelligently and respond rapidly to market demands.</p>
              </div>
              <div className='blogdetails-2-15'>
                <Link to="/BlogWithSidebar">Read More</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BlogWithSidebar