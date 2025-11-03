import React, { useState } from 'react'
import "./GetInTouchNow.css"
import business from "../public/Business Meeting.jpg"

const GetInTouchNow = () => {
    const [input,setinput] = useState({
        FullName:"",
        EmailAddress:"",
        TypesOfServices:"",
        WiteYourMessage:"",

    })
    const HandleData=(e)=>{
        const {name , value} = e.target;
        setinput({...input,[name]:value});
    }

    const HandleSubmit = (e) => {
        e.preventDefault();
        console.log("FullName:", input.FullName);
        console.log("EmailAddress:", input.EmailAddress);
        console.log("TypesOfServices:", input.TypesOfServices);
        console.log("WiteYourMessage:", input.WiteYourMessage);
    };

    
  return (
    <div className='getintouch'>
        <div className='getintouch-1'>
            <div className='getintouch-1-2'>
                <h3>Get In Touch Now__ _ _</h3>
                <h1>Feel Free To Contact <br /> Us</h1>
                <p>To be recognized as a leading IT Services for high reliability partners throughout the world.</p>
                <form onSubmit={HandleSubmit}>
                    <div className='getintouch-1-3'>
                        <div className='getintouch-1-4'>
                            <div className='getintouch1-5'>
                                <input type="text" name='FullName' value={input.FullName} placeholder='Full Name' onChange={HandleData}/>
                            </div>
                            <div className='getintouch1-5'>
                                <input type="email" name="EmailAddress" value={input.EmailAddress} placeholder='Email Address' onChange={HandleData} />
                            </div>
                        </div>
                        <div className='getintouch-1-6'>
                            <select
                                name="TypesOfServices"
                                value={input.TypesOfServices}
                                placeholder="Types Of Services" 
                                onChange={HandleData}
                                
                            >
                                <option value="">-- Types Of Services --</option>
                                <option value="UI/UX Design">UI/UX Design</option>
                                <option value=" Graphics Design">Graphics Design</option>
                                <option value="PhotoGraphy">PhotoGraphy</option>
                                <option value="Web Dovelopment">Web Dovelopment</option>
                                <option value="Api Dovelopment">Api Dovelopment</option>
                            </select>
                        </div>
                        <div className='getintouch1-7'>
                            <input type="text" name='WiteYourMessage' value={input.WiteYourMessage} placeholder='Write your Message' onChange={HandleData} />
                        </div> 
                        <div className='getintouch1-8'>
                            <input type="submit" />
                        </div> 
                    </div>
                </form> 
            </div>    
            <div className='getintouch-6'>
                <img src={business} />
            </div> 
        </div>
    </div>
  )
}

export default GetInTouchNow