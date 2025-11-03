import React from "react";
import rings from "../public/rings.svg"
import dollarCurrency from "../public/dollar_Currency.svg"
import star from "../public/star_2.png"
import shield from "../public/shield_check.png"
import modern from "../public/Modran -brands.jpg"
import "./HowWEdo.css"

const Crafting = () => {
  return (
    <>
      <div className="HCrafting">
        <div className="block1">
          <h2>How We Do ___ __ _</h2>
          <h1>Crafting Creative Solutions for Modern Brands</h1>
        </div>
        <div className="block2">
          <img src={rings} />
        </div>
      </div>
      <div className="HCrafting1">
        <div className="block1">
          <div className="block1-1">
            <div className="block1-1-1">
              <img src={dollarCurrency} alt="dollarcurrency" />
            </div>
            <div>
              <h3>Our Mission</h3>
              <p>
                Our Mission is to empower brands by crafting innovative and
                impactful creative solutions. Needs strategic campaigns success
              </p>
            </div>
          </div>
          <div className="block1-1">
            <div className="block1-1-1">
              <img src={star} alt="star" />
            </div>
            <div>
              <h3>Our Vision</h3>
              <p>
                Our Mission is to be the leading creative agency that redefines
                how brands connect with the world. We push the boundaries of
                creativity
              </p>
            </div>
          </div>
          <div className="block1-1">
            <div className="block1-1-1">
              <img src={shield} alt="shield" />
            </div>
            <div>
              <h3>What Sets us Apart</h3>
              <p>
                Fostering culture of innovation and continous growth, we aim to
                shape the future of branding and help clients reach their full
                potential creativity
              </p>
            </div>
          </div>
        </div>
        <div className="block2">
          <img src={modern} alt="Modern" />
        </div>
      </div>
    </>
  );
};

export default Crafting;