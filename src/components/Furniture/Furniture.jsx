import React from 'react';  
import MyCarousel from '../MyCarousel/MyCarousel';
import './Furniture.css';
import { useNavigate } from 'react-router-dom';

function Furniture() {

  const navigate = useNavigate();

  const handleback = () => {
    navigate('/select');
    };

  return (
    <>
    <MyCarousel/> 
    <div className="furniture-container">
    <p class="unavail-text furniture-comingsoon">Sit Tight! We're Coming Soon!</p>
    <button onClick={handleback} class="button-next back-button">Go Back!</button>
    </div>
    </>  
  )
}

export default Furniture;