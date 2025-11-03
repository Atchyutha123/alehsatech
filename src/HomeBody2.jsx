import React, { useState, useEffect } from 'react'
import "./HomeBody2.css"

const HomeBody2 = () => {
    const [count1, setcount1] = useState(0);
    const [count2,setcount2] = useState(0);
    const [count3,setcount3] = useState(0);
    const [count4,setcount4] = useState(0);
    useEffect(() => {
    const interval = setInterval(() => {
      setcount1((prev) => {
        if (prev < 9) {
          return prev + 1;
        } else {
          clearInterval(interval); 
          return prev;
        }
      });
        }, 500);
    },[]);

    useEffect(() => {
    const interval = setInterval(() => {
      setcount2((prev) => {
        if (prev < 100) {
          return prev + 1;
        } else {
          clearInterval(interval); 
          return prev;
        }
      });
        }, 300);
    },[]);
    
    useEffect(() => {
    const interval = setInterval(() => {
      setcount3((prev) => {
        if (prev < 70) {
          return prev + 1;
        } else {
          clearInterval(interval); 
          return prev;
        }
      });
        }, 300);
    },[]);

    useEffect(() => {
    const interval = setInterval(() => {
      setcount4((prev) => {
        if (prev < 80) {
          return prev + 1;
        } else {
          clearInterval(interval); 
          return prev;
        }
      });
        }, 300);
    },[]);
  return (
    <div className='homebody2'>
        <div className='homebody2-1'>
            <div className='homebody2-2'>
                <h1>{count1}+</h1>
                <h3>Years of Experience</h3>
            </div>
            <div className='homebody2-3'>
                <h1>{count2}+</h1>
                <h3>Happy Customer</h3>
            </div>
            <div className='homebody2-2'>
                <h1>{count3}+</h1>
                <h3>Project Delivered</h3>
            </div>
            <div className='homebody2-3'>
                <h1>{count4}+</h1>
                <h3>Employees</h3>
            </div>
        </div>
    </div>
  )
}

export default HomeBody2