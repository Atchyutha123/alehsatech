import React from "react";
import certificationNumber from "../public/Cerification-logo.jpg";
import udyamum1 from "../public/udyamum1.jpg"
import certificationLogo from "../public/Certification-number.jpg";
import "./Certificate.css"
import { useNavigate } from "react-router-dom";
const Certificate = () => {
    const navigate = useNavigate()
  return (
    <>
      <div className="certificate">
        <div className="block1">
          <h1>Government-Recognized IT Service Provider</h1>
          <button>View Certificate</button>
        </div>
        <div className="block2">
          <img src={certificationLogo} />
          <img src={udyamum1} />
          <img src={certificationNumber} />
        </div>
      </div>
    </>
  );
};

export default Certificate;