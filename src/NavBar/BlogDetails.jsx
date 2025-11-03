import React, { useState } from 'react';
import "./BlogDetails.css";
import { Form, Link } from 'react-router-dom';
import blog111 from "../../public/blog111.jpg";
import blog112 from "../../public/blog112.png";
import blog113 from "../../public/blog113.avif";
import blog1114 from "../../public/rshqrve3pctomsksm2pw.jpg";
import sqg from "../../public/sqgeeqfhn5dtnlwrjqmk.jpg";
import yq8 from "../../public/yq8ucmcqijyohvmsrbcd.jpg";
import person from "../../public/professional man.jpg";


const BlogDetails = () => {
  const [fromData,setfromdata] = useState({
    yourname: " ",
    emailaddress: " ",
    message: " ",
  })

  const HandleData=(e)=>{
        const {name , value} = e.target;
        setfromdata({...fromData,[name]:value});
    }

    const HandleSubmit = (e) => {
        e.preventDefault();
    }    
  return (
    <div>
      <div className='blog'>
        <h1>Blog Details</h1>
        <div className="blog-1">
          <ol>
            <li><Link to="/">Home</Link></li>
            <span style={{color:'white', fontSize:"20px"}}>/</span>
            <li><Link to="/BlogDetails">Blog Details</Link></li>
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
                      <Link href="#"><span>Engineering Talent Solutions</span><span> (7)</span></Link>
                    </li>
                    <li>
                      <Link href="#"><span>IT &amp; Software Development Staffing</span><span> (4)</span></Link>
                    </li>
                    <li>
                      <Link href="#"><span>Email Marketing</span><span> (5)</span></Link>
                    </li>
                    <li>
                      <Link href="#"><span>Data Warehousing &amp; Analytics Solutions</span><span> (3)</span></Link>
                    </li>
                    <li>
                      <Link href="#"><span>Affiliate Marketing</span><span> (6)</span></Link>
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
                  <Link href="#">Marketing</Link>
                  <Link href="#">Agency</Link>
                  <Link href="#">Search Engine</Link>
                  <Link href="#">Influencer</Link>
                  <Link href="#">Advertising</Link>
                  <Link href="#">Branding</Link>
                </div>
              </div>
            </div>
            <div className='blogdetail-2-10'>
              <div className='blogdetail-2-11'>
                <img src={blog1114} />
              </div>
              <div className='blogdetail-2-12'>
                <h2>Benefits of IT Services for Small Businesses</h2>
                <p>One of the primary benefits of managed IT services is cost savings. Small businesses typically have limited budgets and resources to dedicate to IT infrastructure and support. By working with a managed IT services provider, small businesses can leverage the provider's economies of scale to access enterprise-level IT solutions at a fraction of the cost of building and maintaining an in-house IT team. Managed IT services providers also offer flexible pricing models, which allow small businesses to pay only for the services they need, when they need them.</p>
                <p>Another benefit of managed IT services is improved security and compliance. Small businesses are increasingly vulnerable to cyber attacks, and failing to comply with industry regulations can result in significant financial and legal consequences. Managed IT services providers offer advanced security solutions, such as firewalls, anti-virus software</p>
                <p>Managed IT services providers offer access to a team of IT experts with specialized knowledge and experience in a wide range of IT solutions and technologies. This enables small businesses to leverage the expertise of the managed IT services provider to develop and implement the best IT solutions for their unique needs. It also ensures that small businesses are always up-to-date with the latest IT trends and technologies. hey proactively monitor IT systems and networks, identifying and resolving issues before they cause disruptions. They also provide regular maintenance and updates, ensuring that IT infrastructure is running at peak performance. This enables small businesses to focus on their Post gallery image</p>
              </div>
              <div className='blogdetail-2-13'>
                <div className='blogdetail-2-14'>
                  <img src={sqg} />
                </div>
                <div className='blogdetail-2-14'>
                  <img src={yq8} />
                </div>
              </div>
              <div className='blogdetail-2-15'>
                <p>Quickly build covalent data after turnkey content. Distinctively reconceptualize customized growth strategies via prospective potentialities. Professionally pursue cutting-edge web-readiness vis-a-vis just in time infrastructures. Conveniently target client-based systems with turnkey sources.</p>
                <p>Collaboratively syndicate focused opportunities for interactive deliverables. Assertively initiate client-based infomediaries through collaborative mindshare create bleeding-edge meta-services</p>
              </div>
              <div className='blogdetail-2-16'>
                <button>Tags</button>
                <button>Advice</button>
                <button>Author</button>
                <button>Consulting</button>
                <button>Business</button>
              </div>
              <div className='blogdetail-2-17'>
                <div className='blogdetail-2-18'>
                  <img src={person} />
                </div>
                <div className='blogdetail-2-19'>
                  <h3>William Benjamin</h3>
                  <span>Author</span>
                  <p>Re-engineer multimedia based internal or "organic" sources for progressive vortals. Assertively leverage existing economically sound total linkage whereas global best practices.</p>
                </div>
              </div>
              <div className='blogdetail-3'>
                <h2>03 Comments</h2>
                <div className='blogdetail-3-1'>
                  <div className='blogdetail-3-2'>
                    <img src={person} />
                  </div>
                  <div className='blogdetail-3-3'>
                    <div className='blogdetail-3-4'>
                      <div>
                        <p>15 Jun, 2024</p>
                        <h3>Daniel Adam</h3>
                      </div>
                      <div>
                        <span>Reply</span>
                      </div>
                    </div>
                    <p>Empower multifunctional e-commerce for prospective applications. Seamlessly productivate plug-and-play markets whereas synergistic scenarios.</p>
                  </div>  
                </div>
                <hr />

                <div className='blogdetail-3-1'>
                  <div className='blogdetail-3-2'>
                    <img src={person} />
                  </div>
                  <div className='blogdetail-3-3'>
                    <div className='blogdetail-3-4'>
                      <div>
                        <p>15 Jun, 2024</p>
                        <h3>Zenelia Lozhe</h3>
                      </div>
                      <div>
                        <span>Reply</span>
                      </div>
                    </div>
                    <p>Empower multifunctional e-commerce for prospective applications. Seamlessly productivate plug-and-play markets whereas synergistic scenarios.</p>
                  </div>  
                </div>
                <hr />

                <div className='blogdetail-3-1'>
                  <div className='blogdetail-3-2'>
                    <img src={person} />
                  </div>
                  <div className='blogdetail-3-3'>
                    <div className='blogdetail-3-4'>
                      <div>
                        <p>15 Jun, 2024</p>
                        <h3>Jhon Smith</h3>
                      </div>
                      <div>
                        <span>Reply</span>
                      </div>
                    </div>
                    <p>Empower multifunctional e-commerce for prospective applications. Seamlessly productivate plug-and-play markets whereas synergistic scenarios.</p>
                  </div>  
                </div>
                <hr />
              </div>
              <div className='blogdetails-4'>
                <h2>Leave a Reply</h2>
                <div className='blogdetails-4-1'>
                  <form onSubmit={HandleSubmit}>
                    <div className='blogdetails-4-2'>
                      <div className='blogdetails-4-3'>
                        <div className='blogdetails-4-4'>
                          <label>Your Name*</label>
                          <input type="text"  value={fromData.yourname} name='yourname' placeholder='Your Name' onChange={HandleData} />
                        </div>
                        <div className='blogdetails-4-4'>
                          <label>Your Email*</label>
                          <input type="email" name="emailaddress" placeholder='Email Address' value={fromData.emailaddress} onChange={HandleData} />
                        </div>
                      </div>
                      <div className='blogdetails-4-5'>
                        <label>Message*</label>
                        <input type="text" placeholder='Enter Your Comments' value={fromData.message} name='messages' onChange={HandleData} />
                      </div>
                      <div className='blogdetails-4-6'>
                        <input type="submit" />
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default BlogDetails