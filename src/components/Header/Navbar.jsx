import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css'; 

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <img src="/Logo1.png" alt="logo" className='logo-img'/>
      </div>
      <ul className={`menu ${isMobileMenuOpen ? 'active' : ''}`}>
        <li><Link to="/" onClick={closeMobileMenu}>HOME</Link></li>
        <li><Link to="/pickups" onClick={closeMobileMenu}>PICKUPS</Link></li>
        <li><Link to="/howitworks" onClick={closeMobileMenu}>HOW IT WORKS</Link></li>
        <li><Link to="/aboutus" onClick={closeMobileMenu}>ABOUT US</Link></li>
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
