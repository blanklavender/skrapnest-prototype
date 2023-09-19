import React from 'react';
import MyCarousel from '../MyCarousel/MyCarousel';
import VendorList from './VendorList';

function Scrap({vendors}) {
  return (
    <>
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