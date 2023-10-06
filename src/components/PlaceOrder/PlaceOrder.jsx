import React, {useState} from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Breadcrumb from '../Breadcrumb/Breadcrumb';
import './PlaceOrder.css';

const PlaceOrder = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: '',
        address: '',
        kgRange: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
        ...formData,
        [name]: value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        navigate('/vendor/place-order/summary', { state: formData });
    };

  return (
    <>
    <Breadcrumb/>
    <div className="order-container">
        <div className="order-heading">
            <h1 className="fheading">Place Order</h1>
        </div>
        <form onSubmit={handleSubmit}>
            <div className="order-form">
            <div className="form-left">
                <div className="fvendor">
                    <label className="form-label">Selected Vendor:</label>
                    <h2 className="fvendor-name">Jagdish Patel</h2>
                </div>
                <div className="fentity">
                    <label htmlFor="email" className="form-label">Your Email-ID:</label>
                    <input type="email" 
                    id="email"
                    name="email"
                    pattern="[a-zA-Z0-9._%+-]+@(gmail\.com|hotmail\.com)"
                    value={formData.email}
                    onChange={handleChange}
                    className='po-input'
                    required/>
                </div>
                <div className="fentity">
                    <label htmlFor="address" className="form-label">Your Address:</label>
                    <div className="smessage-box">
                    <textarea
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    className="message-input"
                    required/>                        
                    </div>
                </div>
            </div>

            <div className="form-right">
                <div className='fentity'>
                    <label htmlFor="kgRange" className="form-label">Estimated weight range of your scrap items (in kgs) </label>
                    <select className='foption' 
                    id="kgRange"
                    name="kgRange"
                    value={formData.kgRange}
                    onChange={handleChange}
                    required
                    >
                        <option value="">Select range</option>
                        <option value="2-10">2-10</option>
                        <option value="11-20">11-20</option>
                    </select>
                </div>
                <div className='fentity'>
                    <label htmlFor="sellTime" className="form-label">When do you want to sell?</label>
                    <select className='foption'
                    id="sellTime"
                    name="sellTime"
                    value={formData.sellTime}
                    onChange={handleChange}
                    required
                    >
                        <option value="">Select an option</option>
                        <option value="Today">Today</option>
                        <option value="Tomorrow">Tomorrow</option>
                        <option value="Week">This week</option>
                    </select>
                </div>
                <div className="fentity">
                    <label className="form-label">Message (if any) </label>
                    <div className="smessage-box">
                    <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="message-input"
                    />
                     </div>
                </div>
                <button type="submit" className='button-next'>Proceed</button>
            </div>
            </div>
        </form>                   
    </div>
    </>
  )
}

export default PlaceOrder