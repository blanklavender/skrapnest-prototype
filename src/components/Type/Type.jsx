import React from 'react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './Type.css'
import MyCarousel from '../MyCarousel/MyCarousel';
import LocButton from '../LocButton/LocButton';
import { db } from '../../config/firebase';
import { getDocs, collection, query, where } from 'firebase/firestore';
import { useSelector } from 'react-redux';

const Type = () => {

  const subArea = useSelector((state) => state.subArea);
  const [vendorsAvailable, setVendorsAvailable] = useState(null);

  useEffect(() => {
    const checkvendors = async () => {
      try {
        const vendorsRef = collection(db, 'vendors');
        const q = query(vendorsRef, where('subArea', '==', subArea));
        const snapshot = await getDocs(q);

        if (!snapshot.empty) {
          setVendorsAvailable(true);
        } else {
          setVendorsAvailable(false);
        }
      } catch (error) {
        console.error('Error checking vendors:', error);
      }
    };
    
    if (subArea) {
      checkvendors();
    }
  }, [subArea]);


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
        <>
        {subArea && vendorsAvailable !== null && (
          <div className='option-container'>
            {vendorsAvailable ? (
              <>
              <div className="button-area">
              <Link className='link' to="/scrap">
                <button className="type-option scrap">
                </button>
              </Link>
              <h2 className='button-label'>Scrap</h2>
              </div>
              <div className="button-area">
              <Link className='link' to="/furniture">
                <button className="type-option furniture">
                </button>
              </Link>
              <h2 className='button-label'>Furniture</h2>
              </div>
              </>
            ) : (
              <div className='unavail-container'>
              <p class="unavail-text">Sit Tight! We're Coming Soon!</p>
              <p class="unavail-bottom">Our team is working tirelessly to bring  our service to your location</p>
              <img className='locator-png' src="/locator.png" alt="locator"/>
              </div>
            )}
          </div>
        )}
        </>
      </div>
    </>
  )
}

export default Type