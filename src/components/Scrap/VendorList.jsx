import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './VendorList.css';
import { db } from "../../config/firebase";
import { getDocs, collection } from 'firebase/firestore';

function VendorList() {

  const [vendors, setVendors] = useState([])

  useEffect(() => {

    const fetchVendors = async () => {
      try {
        const vendorsRef = collection(db,'vendors');
        const snapshot = await getDocs(vendorsRef);
        const vendorData = [];

        snapshot.forEach((doc) => {
          const vendor = doc.data();
          vendorData.push(vendor); 
        });

        setVendors(vendorData);
      } catch (error) {
        console.error('Error fetching vendors:', error);
      }
    };
    fetchVendors();
  }, []);

  return (
    <div className="vendor-page-container">
    <div className="vendor-list">
        {vendors.map((vendor, index) => (
        <Link key={vendor.id} to={`/vendor/${vendor.id}`}>
          <div key={index} className="vendor-card">
            <img src='/man.png' alt={vendor.name} />
            <h3>{vendor.name}</h3>
            <div className="vendor-place">
              <img src='shop-icon.png' alt='icon' className="shop-icon"/>
              <div className="card-shop-name">
                <h5>{vendor.shopName}</h5>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  </div>
  );
}

export default VendorList