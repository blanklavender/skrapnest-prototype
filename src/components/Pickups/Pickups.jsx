import React, { useState, useEffect } from 'react';
import './Pickups.css';
import { useNavigate } from 'react-router-dom';
import OrderDetails from './OrderDetails';

const data = [
  { orderId: 1, status: 'scheduled', date: '2023-09-15', details: 'Details for order 1' },
  { orderId: 2, status: 'completed', date: '2023-09-16', details: 'Details for order 2' },
  { orderId: 3, status: 'cancelled', date: '2023-09-17', details: 'Details for order 3' },
];

function Pickups() {

  const navigate = useNavigate();
  const [selectedRow, setSelectedRow] = useState(null);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  const handleRowClick = (orderId) => {
    if (windowWidth > 768) {
      // Desktop view
      setSelectedRow(orderId);
    } else {
      // Mobile view
      navigate(`/order-details/${orderId}`);
    }
  };

  useEffect(() => {
    // Update the window width state when the window is resized
    const handleWindowResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener('resize', handleWindowResize);

    return () => {
      window.removeEventListener('resize', handleWindowResize);
    };
  }, []);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (
        selectedRow &&
        !e.target.closest('.table-container') &&
        !e.target.closest('.order-details')
      ) {
        setSelectedRow(null);
      }
    };

    document.addEventListener('click', handleOutsideClick);

    return () => {
      document.removeEventListener('click', handleOutsideClick);
    };
  }, [selectedRow]);
  
  
  return (
    <div>
      <div className="pick-title">
        Pickups
      </div>
      <div className="pickup-container">
        <div className="table-container">
          <table className='order-table'>
            <thead>
              <tr>
              <th>Order ID</th>
              <th>Status</th>
              <th>Date of Order</th>
              <th>Order Details</th>
              </tr>
            </thead>
            <tbody>
            {data.map((item) => (
                <tr
                  key={item.orderId}
                  className={selectedRow === item.orderId ? 'selected-row' : ''}
                >
                  <td>{item.orderId}</td>
                  <td className={`status-${item.status}`}>{item.status}</td>
                  <td>{item.date}</td>
                  <td>
                    <button
                      onClick={() => handleRowClick(item.orderId)} // Trigger handleRowClick on button click
                      className="know-more-button"
                    >
                      Know More
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="order-details">
            {selectedRow && windowWidth > 768 && (
            <OrderDetails
              orderId={data.find((item) => item.orderId === selectedRow).orderId}
            />
          )}
        </div>
      </div>
    </div>
  )
}

export default Pickups