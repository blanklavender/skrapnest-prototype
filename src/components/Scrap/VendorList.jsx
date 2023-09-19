import React from 'react';
import { Link } from 'react-router-dom';
import './VendorList.css';

function VendorList({vendors}) {
  return (
    <div className="vendor-list">
        {vendors.map((vendor, index) => (
        <Link key={vendor.id} to={`/vendor/${vendor.id}`}>
        <div key={index} className="vendor-card">
          <img src={vendor.imageURL} alt={vendor.name} />
          <h3>{vendor.name}</h3>
          <div className="vendor-place">
            <img src='shop-icon.png' alt='icon' className="shop-icon"/>
            <h5>{vendor.place}</h5>
          </div>
        </div>
        </Link>
      ))}
    </div>

  );
}

export default VendorList