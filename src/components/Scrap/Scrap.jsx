import React from 'react';  
import MyCarousel from '../MyCarousel/MyCarousel';
import VendorList from './VendorList';
import Breadcrumb from '../Breadcrumb/Breadcrumb';
import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { collection, query, where, getCountFromServer } from 'firebase/firestore';
import { db } from '../../config/firebase';

function Scrap({vendors}) {

  const subArea = useSelector((state) => state.subArea);
  const [vendorsCount, setVendorsCount] = useState(0);

  useEffect(() => {
    const checkvendors = async () => {
      try {
        const vendorsRef = collection(db, 'vendors');
        const q = query(vendorsRef, where('subArea', '==', subArea));
        const snapshot = await getCountFromServer(q);

        setVendorsCount(snapshot.data().count);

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
    <Breadcrumb />
      <MyCarousel/>
      <div className="scrap-body">
        <div className="title-quote">
            <h1 style={{padding:'20px 0 0 0'}}>Vendors in {subArea} Region</h1>
            <h3>{vendorsCount} vendors in your nearby area</h3>
        </div>
        <div className="vendors-list">
          <VendorList vendors={vendors}/>
        </div>
      </div>     
    </>  
  )
}

export default Scrap;