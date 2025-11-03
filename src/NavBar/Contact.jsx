import React, { useState } from 'react';
import "./Contact.css";
import { Link } from 'react-router-dom';
import headphone from "../../public/head_phone.svg";
import email from "../../public/email_2.svg";
import location from "../../public/location.svg";

const Contact = () => {
  const [formdata,setformdata] = useState({
    yourname:"",
    emailAddress:"",
    Phonenumber:"",
    selectservices:"",
    writeamessage:"",
  })

  const HandleData=(e)=>{
        const {name , value} = e.target;
        setformdata({...formdata,[name]:value});
    }

    const HandleSubmit = (e) => {
        e.preventDefault();
        console.log("your Name:",formdata.yourname);
        console.log("email Address:",formdata.emailAddress);
        console.log("phone Number:",formdata.Phonenumber);
        console.log("select Services:",formdata.selectservices);
        console.log("write a message:",formdata.writeamessage);
    };
  return (
    <div>
        <div className='contact'>
        <h1>Contact Us</h1>
        <div className="contact-1">
          <ol>
            <li><Link to="/">Home</Link></li>
            <span style={{color:'white', fontSize:"20px"}}>/</span>
            <li><Link to="/Blog">Contact Us</Link></li>
          </ol>
        </div>
      </div>

      <div className='contact-2'>
        <div className='contact-2-1'>
          <div className='contact-2-2'>
            <div className='contact-2-3'>
              <h5>Work With Us</h5>
              <h2>Let’s working together</h2>
              <p>Thank you for your interest in Attach Web Agency. We're excited to hear from you and discuss...</p>
            </div>
            <div className='contact-2-4'>
              <div className='contact-2-5'>
                <div>
                  <span><img src={headphone} /></span>
                </div>
                <div>
                  <h5>Call Us For Query</h5>
                  <p>(+91 799 511 3311)</p>
                </div>
              </div>

              <div className='contact-2-5'>
                <div>
                  <span><img src={email} /></span>
                </div>
                <div>
                  <h5>Email Anytime</h5>
                  <p>HRIndia@alehsatech.com</p>
                </div>
              </div>

              <div className='contact-2-5'>
                <div>
                  <span><img src={location} /></span>
                </div>
                <div>
                  <h5>Visit Our Office</h5>
                  <p>B1-49, Huda colony, Chanda Nagar,Hyd-500050</p>
                </div>
              </div>
            </div>
          </div>

          <div className='contact-2-6'>
            <div className='contact-2-7'>
              <form onSubmit={HandleSubmit}>
                <div className='contact-2-8'>
                  <div>
                    <input type="text" value={formdata.yourname} name='yourname'placeholder='Your Name*' onChange={HandleData} />
                  </div>
                  <div>
                    <input type="email" name="emailAddress" value={formdata.emailAddress} placeholder='Email Address*' onChange={HandleData} />
                  </div>
                </div>
                <div className='contact-2-8'>
                  <div>
                    <input type="text" name="Phonenumber" value={formdata.Phonenumber} placeholder='Phone Number*' onChange={HandleData} />
                  </div>
                  <div>
                    <input type="text" name='selectservices' value={formdata.selectservices} placeholder='Select Services*' onChange={HandleData} />
                  </div>
                </div>
                <div className='contact-2-9'>
                  <input type="text" name='Writeamessage' value={formdata.writeamessage} placeholder='Write A Message*' onChange={HandleData}/>
                </div>
                <div className='contact-2-10'>
                  <input type="submit" />
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      <div className='contact-3'>
        <div>
          <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7610.7214554803695!2d78.32644653672655!3d17.490285483657882!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb928cc008ac85%3A0x5a35bb03458bda84!2sHUDA%20Colony%2C%20Chanda%20Nagar%2C%20Hyderabad%2C%20Telangana%20500133%2C%20India!5e0!3m2!1sen!2sbd!4v1749199403039!5m2!1sen!2sbd" loading="lazy"></iframe>
        </div>
      </div>
    </div>
  )
}

export default Contact