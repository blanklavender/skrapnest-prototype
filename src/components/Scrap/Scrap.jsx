import React from 'react';  
import MyCarousel from '../MyCarousel/MyCarousel';
import VendorList from './VendorList';
import Breadcrumb from '../Breadcrumb/Breadcrumb';
import LocButton from '../LocButton/LocButton';

function Scrap({vendors}) {
  return (
    <>
    <Breadcrumb />
      <MyCarousel/>
      <div className="scrap-body">
        <div className="title-quote">
            <h1>Vendors in Nerul Region</h1>
            <h3>20 vendors in your nearby area</h3>
        </div>
        <div className="vendors-list">
          <VendorList vendors={vendors}/>
        </div>
      </div>     
    </>  
  )
}

export default Scrap;