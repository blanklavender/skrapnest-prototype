import React from 'react';
import './OrderDetails.css';
import { useParams } from 'react-router-dom';

const orderDetailsList = [
  {
    orderId: 1,
    vendorName: 'Vendor A',
    weightRange: '100-200 lbs',
    sell: 'Immediately',
    status: 'SCHEDULED',
  },
  {
    orderId: 2,
    vendorName: 'Vendor B',
    weightRange: '50-100 lbs',
    sell_date: '05-08-2023',
    status: 'COMPLETED',
  },
  {
    orderId: 3,
    vendorName: 'Vendor C',
    weightRange: '200-300 lbs',
    sell: 'Immediately',
    status: 'CANCELLED',
  },
];

const OrderDetails = () => {

  const { orderId } = useParams();

  const orderDetail = orderDetailsList.find((item) => item.orderId === parseInt(orderId));

  if (!orderDetail) {
    // When the order detail is not found
    return (
    <div>Order details not found</div>
    );

  }

  return (
    <div className='det-container'>
    <div className="order-req">
        <h2 className='det-heading'>Your Request</h2>
        </div>
        <div className="order-entity">
        <h3 className="req-label">Vendor: </h3>
        <h3 className="req-data">{orderDetail.vendorName}</h3>
        </div>
        <div className="order-entity">
        <h3 className="req-label">Weight Range: </h3>
        <h3 className="req-data">{orderDetail.weightRange}</h3>
        </div>
        {orderDetail.status === 'COMPLETED' && (
          <>
          <div className="order-entity">
            <h3 className="req-label">Order Completed On: </h3>
            <h3 className="req-data">{orderDetail.sell_date}</h3>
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
        {(orderDetail.status === 'CANCELLED' || orderDetail.status === 'SCHEDULED') && (
          <>
          <div className="order-entity">
            <h3 className="req-label">Sell: </h3>
            <h3 className="req-data">{orderDetail.sell}</h3>
          </div>
          <div className="order-entity">
            <h3 className="req-label">Status: </h3>
            {orderDetail.status === 'CANCELLED' && (
                <h3 className="cancel req-data">{orderDetail.status}</h3>
            )}
            {orderDetail.status === 'SCHEDULED' && (
                <h3 className="schedule req-data">{orderDetail.status}</h3>
            )}
            
          </div>
          {orderDetail.status === 'SCHEDULED' && (
              <button className='button-next cancel-button'>Cancel Pickup Request</button>
          )}
          </>
        )}
  </div>
  )
}

export default OrderDetails;