  import React, { useState, useEffect } from 'react';
  import './Pickups.css';
  import { useNavigate } from 'react-router-dom';
  import OrderDetails from './OrderDetails';
  import { db, auth } from "../../config/firebase";
  import { getDocs, collection, query, orderBy } from 'firebase/firestore';
  import { useSelector } from 'react-redux';

  function Pickups() {

    const navigate = useNavigate();

    useEffect(() => {
      const unsubscribe = auth.onAuthStateChanged(user => {
        if (!user) {
          navigate('/signup');
        }
      });
      return () => unsubscribe();
    }, []);

    const [orders, setOrders] = useState([]);
    const [selectedRow, setSelectedRow] = useState(null);
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);
    const [loading, setLoading] = useState(true);
    const customDocId = useSelector((state) => state.customDocId);

    const handleRowClick = (orderId) => {
      if (windowWidth > 768) {
        setSelectedRow(orderId);
        
      } else {
          navigate(`/pickups/${orderId}`);  
      }}
      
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

    const fetchOrders = async () => {
      try {
        if (customDocId) 
        {
        const addressRef = collection(db, 'users2', customDocId, 'orders')  ;
        const q = query(addressRef, orderBy('date', 'desc')); 
        const snap = await getDocs(q);
        const orderData = [];
        snap.forEach((doc) => {
          const order = doc.data();
          orderData.push(order); 
        });
        setOrders(orderData);
        setLoading(false);
      }
      } catch (error) {
        console.error('Error fetching orders:', error);
        setLoading(false);
      }
    };

    useEffect(() => {
      fetchOrders();
    }, [customDocId]);

    useEffect(() => {
      localStorage.setItem('orders', JSON.stringify(orders));
    }, [orders]);
    
    return (
      <div>
        <div>
          <h1 className='headingpad fheading'>Pickups</h1>
        </div>
        <div className="pickup-container">
          <div className="table-container">
            <table className='order-table'>
            {orders.length > 0 ? 
            (
              <thead>
                <tr>
                <th>Order ID</th>
                <th>Status</th>
                <th>Date of Order</th>
                <th>Order Details</th>
                </tr>
              </thead>
            )
            :
            (<></>)
            }
              
              <tbody>
              {loading?
              (
                <>
                <tr>
                  <td rowSpan={4}>Loading...</td>
                </tr>
                </>
              ):
              (
                <>
                {orders.length > 0 ? (
                  orders.map((item, index) => (
                    <tr
                      key={item.orderId}
                      className={selectedRow === item.orderId ? 'selected-row' : ''}
                    >
                      <td>{index + 1}</td> 
                      <td className={`status-${item.status}`}>{item.status}</td>
                      <td>{item.urgency}</td>
                      <td>
                        <button
                          onClick={() => handleRowClick(item.orderId)}
                          className="know-more-button"
                        >
                          Know More
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <>
                  <tr>
                    <td colSpan="4" style={{color:'darkgray', fontSize:'27px'}}>No orders placed</td>
                  </tr>
                  </>
                )}
                </>
              )
            }
              
              </tbody>
            </table>
          </div>

          <div className="order-details">
              {selectedRow && windowWidth > 768 && (
              <OrderDetails
                selectedRow = {selectedRow}
              />
            )}
          </div>
        </div>
      </div>
    )
  }

  export default Pickups