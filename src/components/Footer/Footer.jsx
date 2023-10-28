import React from 'react';
import './Footer.css';
import { FaInstagram } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import { BiLogoLinkedin } from "react-icons/bi";

const Footer = () => {
    const handleTnC = () => {
        window.open(' https://skrapppp.github.io/Privacy/termsandconditions.html', '_blank');
      };

    const handlePrivacy = () => {
    window.open('https://skrapppp.github.io/Privacy/', '_blank');
    };

    const handleInstagramClick = () => {
        window.open('https://www.instagram.com/skrapnest/', '_blank');
    };

    const handleMailClick = () => {
        window.open('mailto:admin@skrapnest.com', '_blank');
    };

    const handleLinkedinClick = () => {
        window.open('https://www.linkedin.com/company/skrapnest/', '_blank');
    };

  return (
    <div className="footer-container">
    <div className="footer-divider">
    </div>
    <div className="footer-box">
      <div className="left">
        <a onClick={handlePrivacy}>Privacy Policy</a>
        &nbsp; | &nbsp;
        <a onClick={handleTnC}>Terms & Conditions</a>
      </div>
      <div className="center">
        © 418 Technologies Private Limited. All rights reserved.
      </div>
      <div className="right">
        <a className="insta-icon" onClick={handleMailClick}>
          <IoMdMail/>
        </a>
        <a className="insta-icon" onClick={handleInstagramClick}>
          <FaInstagram/>
        </a>
        <a className="insta-icon" onClick={handleLinkedinClick}>
          <BiLogoLinkedin/>
        </a>
      </div>
    </div>
    </div>
  );
}

export default Footer;
