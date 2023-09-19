import React from 'react';
import { useParams } from 'react-router-dom';

function VendorDetails({ vendors }) {
  const { id } = useParams(); // Get the vendor ID from the URL params
  const vendor = vendors[id];

  if (!vendor) {
    return <div>Vendor not found</div>;
  }

  return (
    <div>
      <h1>Vendor Details</h1>
      <h2>{vendor.name}</h2>
      <p>Address: {vendor.address}</p>
      {/* Add more vendor details as needed */}
    </div>
  );
}

export default VendorDetails;
