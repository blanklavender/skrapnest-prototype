import React from 'react';
import { useParams, Link } from 'react-router-dom';
import './VendorDetails.css';
import Breadcrumb from '../Breadcrumb/Breadcrumb';

function VendorDetails({ vendors, materials, breadcrumbItems }) {
  const { id } = useParams(); 
  const vendor = vendors[id];

  if (!vendor) {
    return <div>Vendor not found</div>;
  }

  return (
    <div>
      <Breadcrumb/>
      <div className="place-container">
        <img src='../mart.png' alt='icon' className='place-image'/>
      </div>
      <div className="details-tab">
        <div className="vendor-info">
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
            <Link to="/vendor/place-order">
            <button className='button-next'>Place Order</button>
            </Link>
          </div>
        </div>
        <div className="vendor-subtitle">
          Accepted Materials
        </div>
        <div className="materials-list-container">
        <div className="materials-list">
          {materials.map((material) => (
            <div key={material.id} className="materials-box">
              <img src={material.imageUrl} alt={material.item} />
              <h3>{material.item}</h3>
            </div>
          ))}
        </div>
      </div>
      </div>   
    </div>
  );
}

export default VendorDetails;
