import React, { useState } from 'react';
import './Navbar.css'; 

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <img src="./Logo1.png" alt="logo" className='logo-img'/>
      </div>
      <ul className={`menu ${isMobileMenuOpen ? 'active' : ''}`}>
        <li><a href="/">HOME</a></li>
        <li><a href="/about">PICKUPS</a></li>
        <li><a href="/services">HOW IT WORKS</a></li>
        <li><a href="/contact">ABOUT US</a></li>
      </ul>
      <div className="mobile-menu-toggle" onClick={toggleMobileMenu}>
        <div className={`bar ${isMobileMenuOpen ? 'open' : ''}`}></div>
        <div className={`bar ${isMobileMenuOpen ? 'open' : ''}`}></div>
        <div className={`bar ${isMobileMenuOpen ? 'open' : ''}`}></div>
      </div>
    </nav>
  );
}

export default Navbar;