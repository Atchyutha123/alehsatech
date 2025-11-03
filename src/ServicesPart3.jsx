import React, { useState } from 'react'
import "./ServicesPart3.css"
import "bootstrap-icons/font/bootstrap-icons.css";


const ServicesPart3 = () => {
    const [formData ,setformBata] = useState({
        FullName :"",
        EmailAddress :"",
        TypeOfService :"",
        SelectDate :"",
        Message :"",
    })
    const HandleData=(e)=>{
        const {name , value} = e.target;
        setformBata({...formData,[name]:value});
    }

    const HandleSubmit = (e) => {
        e.preventDefault();
        console.log("FullName:", formData.FullName);
        console.log("EmailAddress:", formData.EmailAddress);
        console.log("TypesOfServices:", formData.TypeOfService);
        console.log("selectDate:",formData.SelectDate)
        console.log("WiteYourMessage:", formData.Message);
    };

  return (
    <div className='servicepart3'>
        <div className='servicepart3-1'>
            <div className='servicepart3-2'>
                <div className='servicepart3-3'>
                    <p>Let’s Contact__ _ _</p>
                    <h2>Let’s Discuss About the Project</h2>
                </div>
                <div className='servicepart3-4'>
                    <span>
                        <i className="bi bi-telephone-fill" style={{ color: "white" }}></i>
                    </span>
                    <div>
                        <p>+91 799 551 3311</p>
                    </div>
                </div>
                <div className='servicepart3-4'>
                    <span>
                        <i className="bi bi-envelope-fill" style={{color: "white" }}></i>
                    </span>
                    <div>
                        <p>HRindia@alehsatech.com</p>
                        <p>help24/7@touron.com</p>
                    </div>
                </div>
                <div className='servicepart3-4'>
                    <span>
                        <i className="bi bi-geo-alt-fill" style={{color: "white"}}></i>
                    </span>
                    <div>
                        <p>B1-49, Huda Colony, Chanda Nagar.Hyd-500050</p>
                    </div>
                </div>
            </div>

            <div className='servicepart3-5'>
                <div className='servicepart3-6'>
                    <h2>How May We Help You!</h2>
                    <form onSubmit={HandleSubmit}>
                        <div className='servicepart3-7'>
                            <label>Full Name *</label>
                            <input type="text" name='FullName' value={formData.FullName} placeholder='Full Name'onChange={HandleData} />
                        </div>
                        <div className='servicepart3-7'>
                            <label>Email Address *</label>
                            <input type="email" name="EmailAddress" value={formData.EmailAddress} placeholder='Email Address' onChange={HandleData} />
                        </div>
                        <div className='servicepart3-7'>
                            <label>Type Of Service *</label>
                            <select name="TypeOfService" value={formData.TypeOfService} placeholder="Types of Service" onChange={HandleData}>
                                <option value="">-- Types Of Services --</option>
                                <option value="UI/UX Design">UI/UX Design</option>
                                <option value=" Graphics Design">Graphics Design</option>
                                <option value="PhotoGraphy">PhotoGraphy</option>
                                <option value="Web Dovelopment">Web Dovelopment</option>
                                <option value="Api Dovelopment">Api Dovelopment</option>
                            </select>
                        </div>
                        <div className='servicepart3-7'>
                            <label>SelectDate *</label>
                            <input type="date" name="SelectDate" value={formData.SelectDate} placeholder='dd/mm/yyyy' onChange={HandleData}/>
                        </div>
                        <div className='servicepart3-7'>
                            <label>Message *</label>
                            <input type="text" name='Message' value={formData.Message} placeholder='Enter Your Messages' onChange={HandleData} />
                        </div>
                        <div className='serviespath3-8'>
                            <input type="submit" />
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
  )
}

export default ServicesPart3