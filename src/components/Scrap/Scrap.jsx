import React from 'react';
import MyCarousel from '../MyCarousel/MyCarousel';

const Scrap = () => {
  return (
    <>
      <MyCarousel/>
      <div className="scrap-body">
        <div className="title-quote">
            <h1>Vendors in Nerul Region</h1>
            <h3>20 vendors in your nearby area</h3>
        </div>
        <div className="vendor-list">
          <div className="vendor">
            <div className="vendor-img">
              <img src='man.png'/>
            </div>
            <div className="vendor-name">Jagdish Patel</div>
            <div className="vendor-place">Nakoda Old Paper Mart</div>
          </div>
        </div>
      </div>
      
    </>  
  )
}

export default Scrap