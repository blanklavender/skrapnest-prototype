import React from 'react';
import './OrderDetails.css';
import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { db } from '../../config/firebase';
import { doc, collection, getDocs } from 'firebase/firestore';
import { useSelector } from 'react-redux';

function MobileOrderDetails() {

  const customDocId = useSelector((state) => state.customDocId);
  const docId = customDocId;
  const { orderId } = useParams();

  const [loading, setLoading] = useState(true);
  const [orderDetail, setOrderDetail] = useState({
    vendorName: '',
    range: '',
    date: '',
    status: '',
    urgency: '',
  });

  useEffect(() => {
    const fetchData = async () => {
    if(orderId){
      const addressRef = doc(db, 'users2', docId);
      const thatcoll = collection(addressRef, 'orders');
      const snap = await getDocs(thatcoll);

      snap.forEach((doc)=>{
        const addressData = doc.data();
        setOrderDetail(addressData);
        setLoading(false);
      })
    }
    };
  
    fetchData();
  }, [orderId]);

  

  if (!orderDetail) {
    return (
    <div>Order details not found</div>
    );

  }

  return (
  <div className='det-container'>
    {!loading &&
    <>
    <div className="order-req">
    <h2 className='det-heading'>Your Request</h2>
    </div>
    <div className="order-entity">
    <h3 className="req-label">Vendor: </h3>
    <h3 className="req-data">{orderDetail.vendorName}</h3>
    </div>
    <div className="order-entity">
    <h3 className="req-label">Weight Range: </h3>
    <h3 className="req-data">{orderDetail.range}</h3>
    </div>
    {orderDetail.status === 'completed' && (
      <>
      <div className="order-entity">
        <h3 className="req-label">Order Completed On: </h3>
        <h3 className="req-data">{orderDetail.date}</h3>
      </div>
      <div className="order-entity">
        <h3 className="req-label">Status: </h3>
        <h3 className="completed req-data">{orderDetail.status}</h3>
      </div>
      <div className="feedback-button">
          <button className='button-next'>Give Feedback</button>
      </div>
      </>
    )}
    {(orderDetail.status === 'cancelled' || orderDetail.status === 'scheduled') && (
      <>
      <div className="order-entity">
        <h3 className="req-label">Sell: </h3>
        <h3 className="req-data">{orderDetail.urgency}</h3>
      </div>
      <div className="order-entity">
        <h3 className="req-label">Status: </h3>
        {orderDetail.status === 'cancelled' && (
            <h3 className="cancel req-data">{orderDetail.status}</h3>
        )}
        {orderDetail.status === 'scheduled' && (
            <h3 className="schedule req-data">{orderDetail.status}</h3>
        )}
        
      </div>
      {orderDetail.status === 'SCHEDULED' && (
          <button className='button-next cancel-button'>Cancel Pickup Request</button>
      )}
      </>
    )}
    </>
    }
  </div>
  )
}

export default MobileOrderDetails;