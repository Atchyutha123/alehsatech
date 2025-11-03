import React, { useState , useEffect } from 'react';
import "./ServicesPart2.css";
import project from "../public/projrctapp.jpg";
import projectweb from "../public/Projectweb.jpg"
import project2 from "../public/project_bg.png"

const ServicesPart2 = () => {
    const [input , setinput] = useState(0);
    const [input2,setinput2] = useState(0);
    const [input3 , setinput3] = useState(0);
    const [input4 , setinput4] = useState(0);
    useEffect(() => {
        const interval = setInterval(() => {
          setinput((prev) => {
            if (prev < 14) {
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
          setinput2((prev) => {
            if (prev < 500) {
              return prev + 1;
            } else {
              clearInterval(interval); 
              return prev;
            }
          });
            }, 200);
        },[]);

    useEffect(() => {
        const interval = setInterval(() => {
            setinput3((prev) => {
                if (prev < 4) {
                    return prev + 1;
                }else {
                    clearInterval(interval);
                    return prev;
                }
            });
        }, 2000)
    },[])


    useEffect(() => {
        const interval = setInterval(() => {
          setinput4((prev) => {
            if (prev < 45) {
              return prev + 1;
            } else {
              clearInterval(interval); 
              return prev;
            }
          });
            }, 500);
        },[]);

  return (
    <div className='mainproject'>
        <div className='project'>
            <div className='project-1'>
                <img src={project} />
            </div>
            <div className='project-1-2'>
                <h1>
                    Have a project in <br /> mind?
                </h1>
            </div>
            <div className='project-1'>
                <img src={projectweb} />
            </div>
        </div>

        <div className='project-1-3'>
            <div className='project-1-4'>
                <h3>Years of Experience</h3>
                <p>{input}+</p>
            </div>
            <div className='project-1-4'>
                <h3>Happy Customer</h3>
                <p>{input2}+</p>
            </div>
            <div className='project-1-4'>
                <h3>Project Delivered</h3>
                <p>{input3}K+</p>
            </div>
            <div className='project-1-4'>
                <h3>Employees</h3>
                <p>{input4}+</p>
            </div>
        </div>
    </div>
  )
}

export default ServicesPart2