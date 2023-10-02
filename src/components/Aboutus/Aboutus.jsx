import React from 'react';
import './Aboutus.css';

const Aboutus = () => {
  return (
    <div>
      <div>
        <h1 className='headingpad fheading'>About Us</h1>
      </div>
      <div className="about-container">
        <div className="about-para">
          <p className='about-para-inside'>
            <p>SkrapNest is using technology to optimize the scrap industry, from bulk trading companies to household customers.</p>
            <p>Skrapnest provides an easy-to-use platform that allows businesses to manage their scrap disposal with unprecedented ease and efficency. From listing the material to finalizing the sale, every step of the process is designed to save businesses time and effort. </p>
            <p>Whether you have a small amount of household scrap or a large amount from a business, Skrapnest connects you with vendors who can handle it all. </p>
            <p>With Skrapnest, you're not just selling your scrap; you're becoming a part of a movement towards a cleaner, greener world. </p>
          </p>
        </div>
        <div className="about-image">
          <img src="/About_us.png" alt="about-us"/>
        </div>
      </div>
    </div>
  )
}

export default Aboutus