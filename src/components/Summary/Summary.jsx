import React, { useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import Breadcrumb from '../Breadcrumb/Breadcrumb';
import Modal from '../Summary/Modal';
import './Summary.css';
import { v4 as uuidv4 } from 'uuid';
import { collection, setDoc, doc, getDoc, serverTimestamp } from "firebase/firestore";
import { db } from '../../config/firebase';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

function Summary() {


  const location = useLocation();
  const formData = location.state;
  const userDocId = useSelector((state) => state.customDocId);
  const vendorid = useSelector((state) => state.vendorID);
  const [vendorName, setVendorName] = useState('');
  const [vendorShopName, setVendorShopName] = useState('');

  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchVendorData = async () => {
    try {
      console.log('im in');
      const vendorDocRef = doc(db, 'vendors', vendorid);
      const docSnapshot = await getDoc(vendorDocRef);

      if (docSnapshot.exists()) {
        const data = docSnapshot.data();
        setVendorName(data.name);
        setVendorShopName(data.shopName);
      } else {
        console.error('Vendor with vendorId not found.');
      }
    } catch (error) {
      console.error('Error fetching vendor data:', error);
    }
  };  
  fetchVendorData();

  const handleConfirmOrder = () => {
    
    const addOrder = async () => {

      const adddocRef = doc(db, "users2", userDocId);
      const addcoll = collection(adddocRef, 'orders');
      const docRef = doc(addcoll, customDocId);

      const data = {
        orderId: customDocId,
        address: concatenatedAddress,
        date: serverTimestamp(),
        message: formData.message,
        range: formData.kgRange,
        urgency: formData.sellTime,
        status: 'scheduled',
        userId: userDocId,
        vendorName: vendorName,
        shopName: vendorShopName
      };

      setDoc(docRef, data)
        .then(() => {
            console.log("Document has been added successfully");
        })
        .catch(error => {
          console.log(error);
      })
    };
    
    addOrder();
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  if (!formData) {
    return <div>No data to display.</div>;
  }

  function generateCustomDocId() {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    const idLength = 20; 
    let customDocumentId = '';

    for (let i = 0; i < idLength; i++) {
      const randomIndex = Math.floor(Math.random() * characters.length);
      customDocumentId += characters.charAt(randomIndex);
    }

    return customDocumentId;
  }

  var customDocId = generateCustomDocId();
  const concatenatedAddress = `${formData.addressData.flatNo}, ${formData.addressData.buildName}, ${formData.addressData.sector}, ${formData.addressData.street}, ${formData.addressData.city}, ${formData.addressData.state}, ${formData.addressData.zipcode}`;

  return (
    <div>
      <Breadcrumb/>
      <div className="order-container">
        <div className="order-heading">
            <h1 className="fheading">Summary</h1>
        </div>
        <div className="order-data">
            <div className="order-form">
            <div className="form-left">
                <div className="fvendor">
                    <label className="form-label">Selected Vendor:</label>
                    <h2 className="fvendor-name">{formData.vendor}</h2>
                    <h3 style={{fontWeight:'400'}}>Address: {formData.vendoradd}</h3>
                </div>
                <div className="fentity">
                    <label htmlFor="email" className="form-label">Your Email-ID:</label>
                    <h2 className="fdata semail">{formData.email}</h2>
                </div>
                <div className="fentity">
                    <label htmlFor="address" className="form-label">Your Address:</label>
                    <h2 className="fdata saddress">
                      {concatenatedAddress}
                      </h2>
                </div>
            </div>

            <div className="form-right">
                <div className='fentity'>
                    <label htmlFor="kgRange" className="form-label">Estimated weight range of your scrap items (in kgs) </label>
                    <h2 className="fdata">{formData.kgRange}</h2>
                </div>
                <div className='fentity'>
                    <label htmlFor="sellTime" className="form-label">When do you want to sell?</label>
                    <h2 className="fdata">{formData.sellTime}</h2>
                </div>
                <div className="fentity">
                    <label className="form-label">Message (if any) </label>
                    {
                      formData.message ? 
                      (
                        <h2 className="fdata">{formData.message}</h2>
                      )
                      :
                      (
                        <h2 className="fdata">-</h2>
                      )
                    }
                </div>
                <button type="submit" className='button-next confirm' onClick={handleConfirmOrder}>CONFIRM</button>
                <Modal isOpen={isModalOpen} onClose={handleCloseModal}/>
            </div>
            </div>
        </div>                  
      </div>
    </div>
  );
};

export default Summary;
