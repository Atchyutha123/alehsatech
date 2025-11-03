import React from 'react';
import clint from "../public/clint pic.webp";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import "./AlehsaSoftechPart2.css"
import AutoPlaySlick5 from './AutoPlaySlick5';

const AlehsaSoftechPart2 = () => {
    
  return (
    <div className='alehsasoftechpart2'>
        <div className='alehsasoftechpart2-1'>
            <div className='alehsasoftechpart2-2'>
                <h4>--- - -Our Testimonial --- - -</h4>
                <h1>Our Clients Are Feeling Good</h1>
                <div className='alehsasoftechpart2-3'>
                    <div className='ale-4'>
                        <img src={clint} />
                    </div>
                    <div className='alehsasoftechpart2-3'>
                        <AutoPlaySlick5 />
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default AlehsaSoftechPart2