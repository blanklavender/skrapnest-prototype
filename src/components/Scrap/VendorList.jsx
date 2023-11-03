import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './VendorList.css';
import { db } from "../../config/firebase";
import { getDocs, collection, query, where, getFirestore } from 'firebase/firestore';
import { useDispatch, useSelector } from 'react-redux';
import { setVendorID, clearVendorId } from '../../redux/actions';

function VendorList() {
  const subArea = useSelector((state) => state.subArea);
  const [vendors, setVendors] = useState([]);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleClearState = () => {
    dispatch(clearVendorId());
  };

  handleClearState();

  useEffect(() => {

    const fetchVendors = async () => {
      try {
        const vendorsRef = collection(db,'vendors');
        const q2 = query(vendorsRef, where('subArea', '==', subArea));
        const snapshot = await getDocs(q2);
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

  const handleCardClick = async (vendor) => {
    const db = getFirestore();
    const vendorsRef = collection(db,'vendors');
    const q = query(vendorsRef, where('name', '==', vendor.name));
    const docSnap = await getDocs(q);

    docSnap.forEach((doc) => {
      const vendorId = doc.id;
      dispatch(setVendorID(vendorId)); 
      navigate(`/vendor/${vendorId}`);
    });

  }

  return (
    <div className="vendor-page-container">
    <div className="vendor-list">
        {vendors.map((vendor, index) => (
          <div key={index} className="vendor-card" onClick={() => handleCardClick(vendor)}>
            <img src='/man.png' alt={vendor.name} />
            <h1>{vendor.id}</h1>
            <h3>{vendor.name}</h3>
            <div className="vendor-place">
              <img src='shop-icon.png' alt='icon' className="shop-icon"/>
              <div className="card-shop-name">
                <h5>{vendor.shopName}</h5>
              </div>
            </div>
          </div>
      ))}
    </div>
  </div>
  );
}

export default VendorList