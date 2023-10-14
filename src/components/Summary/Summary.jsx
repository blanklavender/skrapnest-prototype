import React, { useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import Breadcrumb from '../Breadcrumb/Breadcrumb';
import Modal from '../Summary/Modal';
import './Summary.css';
import { v4 as uuidv4 } from 'uuid';
import { getFirestore, collection, setDoc, doc } from "firebase/firestore";

function Summary() {
  const location = useLocation();
  const formData = location.state;
  const { vendorid } = useParams;
  const currentDate = new Date().toISOString().split('T')[0];

  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleConfirmOrder = () => {

    const addOrder = async () => {

      const db = getFirestore();
      const docRef = doc(db, "sk_orders2", customDocId);

      const data = {
        OrderId: customDocId,
        address: formData.address,
        date: currentDate,
        message: formData.message,
        range: formData.kgRange,
        sellTime: formData.sellTime,
      };

      console.log(data);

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
    const uuid = uuidv4();
    return `${currentDate}.${uuid}`;
  }

  var customDocId = generateCustomDocId();


  return (
    <div>
      <Breadcrumb/>
      <div className="order-container">
        <div className="order-heading">
            <h1 className="fheading">Place Order</h1>
        </div>
        <div className="order-data">
            <div className="order-form">
            <div className="form-left">
                <div className="fvendor">
                    <label className="form-label">Selected Vendor:</label>
                    <h2 className="fvendor-name">{formData.vendor}</h2>
                    <h2 className="fvendor-name">{customDocId}</h2>
                </div>
                <div className="fentity">
                    <label htmlFor="email" className="form-label">Your Email-ID:</label>
                    <h2 className="fdata semail">{formData.email}</h2>
                </div>
                <div className="fentity">
                    <label htmlFor="address" className="form-label">Your Address:</label>
                    <h2 className="fdata saddress">{formData.address}</h2>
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
