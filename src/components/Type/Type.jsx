import React from 'react';
import { Link } from 'react-router-dom';
import './Type.css'
import MyCarousel from '../MyCarousel/MyCarousel';
import LocButton from '../LocButton/LocButton';



const Type = () => {

  return (
    <>
    <MyCarousel/>
      <div className='type-body'>
        <div className="type-header">
          <div className="title-quote">
            <h1>What are you looking to sell?</h1>
            <h3>Choose from a wide variety of items</h3>
          </div>
          <div className="location-drop">
            <LocButton />
          </div>
        </div>

        <div className="option-container">
          <Link className='link' to="/scrap">
            <button className="type-option scrap">
            </button>
          </Link>
          <Link className='link' to="/scrap">
          <button className="type-option furniture">
          </button>
          </Link>
        </div>
        
      </div>
    </>
  )
}

export default Type