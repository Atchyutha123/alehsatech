import React from 'react';
import "./Blog.css";
import { Link } from 'react-router-dom';
import pyhuhu from "../../public/pyhuhujmpyw83haifg6k.avif";
import rnnmtz from "../../public/rnnmtz9grd6jtvjzjt36.jpg";
import kcifu from "../../public/kcifuq5jgkvgeoln2uep.avif";
import zpe3q from "../../public/zpe3q8dldjmabi8oazvz.avif";
import blog from "../../public/uimqig71vws69peb9lik.avif";
import blog2 from "../../public/jfuvr5f8teyliuxgej3x.webp"

const Blog = () => {
  return (
    <div>
      <div className='blog'>
        <h1>Blog</h1>
        <div className="blog-1">
          <ol>
            <li><Link to="/">Home</Link></li>
            <span style={{color:'white', fontSize:"20px"}}>/</span>
            <li><Link to="/Blog">Blog</Link></li>
          </ol>
        </div>
      </div>
      <div className='blog-2'>
        <div className='blog-2-1'>
          <div className='blog-2-2'>
            <div className='blog-2-3'>
              <img src={pyhuhu} />
            </div>
            <div className='blog-2-4'>
              <div className='blog-2-5'>
                <div>
                  <p>👤 By Admin</p>
                </div>
                <div>
                  <p>📌 Blog</p>
                </div>
              </div>
              <div className='blog-2-6'>
                <h2>IT & Software Development Solutions</h2>
              </div>
              <div className='blog-2-7'>
                <Link to="/BlogDetails">Read More ➔</Link>
              </div>
            </div>  
          </div>

          <div className='blog-2-2'>
            <div className='blog-2-3'>
              <img src={rnnmtz} />
            </div>
            <div className='blog-2-4'>
              <div className='blog-2-5'>
                <div>
                  <p>👤 By Admin</p>
                </div>
                <div>
                  <p>📌 Blog</p>
                </div>
              </div>
              <div className='blog-2-6'>
                <h2>Digital Marketing</h2>
              </div>
              <div className='blog-2-7'>
                <Link to="/BlogDetails">Read More ➔</Link>
              </div>
            </div>  
          </div>

          <div className='blog-2-2'>
            <div className='blog-2-3'>
              <img src={kcifu} />
            </div>
            <div className='blog-2-4'>
              <div className='blog-2-5'>
                <div>
                  <p>👤 By Admin</p>
                </div>
                <div>
                  <p>📌 Blog</p>
                </div>
              </div>
              <div className='blog-2-6'>
                <h2>Bussiness Operations</h2>
              </div>
              <div className='blog-2-7'>
                <Link to="/BlogDetails">Read More ➔</Link>
              </div>
            </div>  
          </div>

          <div className='blog-2-2'>
            <div className='blog-2-3'>
              <img src={zpe3q} />
            </div>
            <div className='blog-2-4'>
              <div className='blog-2-5'>
                <div>
                  <p>👤 By Admin</p>
                </div>
                <div>
                  <p>📌 Blog</p>
                </div>
              </div>
              <div className='blog-2-6'>
                <h2>Analytic Solutions</h2>
              </div>
              <div className='blog-2-7'>
                <Link to="/BlogDetails">Read More ➔</Link>
              </div>
            </div>  
          </div>

          <div className='blog-2-2'>
            <div className='blog-2-3'>
              <img src={blog} />
            </div>
            <div className='blog-2-4'>
              <div className='blog-2-5'>
                <div>
                  <p>👤 By Admin</p>
                </div>
                <div>
                  <p>📌 Blog</p>
                </div>
              </div>
              <div className='blog-2-6'>
                <h2>Consulting</h2>
              </div>
              <div className='blog-2-7'>
                <Link to="/BlogDetails">Read More ➔</Link>
              </div>
            </div>  
          </div>

          <div className='blog-2-2'>
            <div className='blog-2-3'>
              <img src={blog2} />
            </div>
            <div className='blog-2-4'>
              <div className='blog-2-5'>
                <div>
                  <p>👤 By Admin</p>
                </div>
                <div>
                  <p>📌 Blog</p>
                </div>
              </div>
              <div className='blog-2-6'>
                <h2>Applications</h2>
              </div>
              <div className='blog-2-7'>
                <Link to="/BlogDetails">Read More ➔</Link>
              </div>
            </div>  
          </div>
        </div>
      </div>  
    </div>
  )
}

export default Blog