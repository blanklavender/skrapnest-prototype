import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css'; 
import { auth } from '../../config/firebase';
import { useNavigate } from 'react-router-dom';

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const [user, setUser] = useState(auth.currentUser); // Initialize user based on auth.currentUser

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  // Use useEffect to listen for changes in auth.currentUser
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((authUser) => {
      if (authUser) {
        // User is signed in.
        setUser(authUser);
      } else {
        // User is signed out.
        setUser(null);
      }
    });

    // Cleanup the listener when the component unmounts
    return () => {
      unsubscribe();
    };
  }, []);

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
        {user ? (
          <>
          <li onClick={() => auth.signOut()}>LOG OUT</li>
          </>
        ) : (
          <li onClick={() => navigate('/signup')}>SIGN UP</li>
        )}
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
