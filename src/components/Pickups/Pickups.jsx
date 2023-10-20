import React, { useState, useEffect } from 'react';
import './Pickups.css';
import { useNavigate } from 'react-router-dom';
import OrderDetails from './OrderDetails';
import { db } from "../../config/firebase";
import { getDocs, collection, query, where, getFirestore } from 'firebase/firestore';

function Pickups({data}) {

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

  useEffect(() => {

    const fetchOrders = async () => {
      try {
        const ordersRef = collection(db,'users2',docid, );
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
    <div>
      <div>
        <h1 className='headingpad fheading'>Pickups</h1>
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