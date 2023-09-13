import React, { useState } from 'react';
import { Link } from 'react-router-dom';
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
        <li><Link to="/">HOME</Link></li>
        <li><Link to="/pickups">PICKUPS</Link></li>
        <li><Link to="/howitworks">HOW IT WORKS</Link></li>
        <li><Link to="/aboutus">ABOUT US</Link></li>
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