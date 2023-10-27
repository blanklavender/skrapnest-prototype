import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import './VendorDetails.css';
import Breadcrumb from '../Breadcrumb/Breadcrumb';
import { getDoc, doc, getFirestore } from 'firebase/firestore';
import { auth } from '../../config/firebase';
import { useNavigate } from 'react-router-dom';

function VendorDetails({ materials }) {
  const { vendorid } = useParams(); 
  const [vendorData, setVendorData] = useState();
  const navigate = useNavigate();

  function handleplaceorder() {

    if(!auth.currentUser){
      navigate('/signup');
    }
    else{
      navigate(`/vendor/${vendorid}/place-order`);
    }
  }

  useEffect(() => {
    const fetchVendor = async () => {
      try {
        const db = getFirestore();
        const docRef = doc(db, "vendors", vendorid);
        const docSnap = await getDoc(docRef);

        if(docSnap.exists()) {
          setVendorData(docSnap.data());
        } else {
            console.log("Vendor not found");
        }

      } 
      catch (error) {
        console.error('Error fetching data: ', error);
      }
    };
    fetchVendor();
  },[vendorid]);

  return (
    <div>
      <Breadcrumb/>
      <div className="place-container">
        {vendorData ? 
        (
          <img src={vendorData.ImageUrl} alt='icon' className='place-image'/>
        ) 
        : 
        (
          <p>Loading Image...</p>
        )
        }
      </div>
      <div className="details-tab">
          { vendorData ? 
          (
            <>
              <div className="vendor-info">
              <img src='../man.png' className='details-icon-img'/>
              <div className="vendor-data">
                <h2>{vendorData.name}</h2>
                <div className="vendor-place">
                  <img src='../shop-icon.png' alt='icon' className="shop-icon"/>
                  <h5>{vendorData.shopName}</h5>
                </div>
                <div className="vendor-place">
                  <img src='../location-icon.png' alt='icon' className="shop-icon"/>
                  <h5>{vendorData.add}</h5>
                </div>
                <button className='button-next' onClick={handleplaceorder}>Place Order</button>
              </div>
              </div>
            </>
          ): 
          (
            <p>Loading vendor data...</p>
          )}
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
