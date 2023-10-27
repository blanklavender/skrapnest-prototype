import React from 'react';
import { Link } from 'react-router-dom';
import './Modal.css'; 

function Modal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="modal">
      <div className="modal-content">
        <h2 className='modal-title'>Wohooo!</h2>
        <img className="modal-tick" src="/tick-1.png"  alt="tick"/>
        <h2 className='modal-subtitle'>Scrap pickup booked</h2>
        <Link to="/pickups">
            <button className='modal-button' onClick={onClose}>OKAY</button>
        </Link>
      </div>
    </div>
  );
}

export default Modal;
