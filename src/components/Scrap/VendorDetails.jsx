import React from 'react';
import { useParams } from 'react-router-dom';
import './VendorDetails.css';

function VendorDetails({ vendors }) {
  const { id } = useParams(); 
  const vendor = vendors[id];

  if (!vendor) {
    return <div>Vendor not found</div>;
  }

  return (
    <div>
      <div className="place-container">
        <img src='../mart.png' alt='icon' className='place-image'/>
      </div>
      <div className="details-tab">
        <img src='../man.png' className='details-icon-img'/>
        <div className="vendor-data">
          <h2>{vendor.name}</h2>
          <div className="vendor-place">
            <img src='../shop-icon.png' alt='icon' className="shop-icon"/>
            <h5>{vendor.place}</h5>
          </div>
          <div className="vendor-place">
            <img src='../location-icon.png' alt='icon' className="shop-icon"/>
            <h5>{vendor.address}</h5>
          </div>
          <button className='button-next'>Place Order</button>
        </div>
      </div>   
    </div>
  );
}

export default VendorDetails;
