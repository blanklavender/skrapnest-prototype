import React from 'react';
import { useState } from 'react';
import { Modal, Button, Dropdown } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import './LocButton.css'
import Loc_modal from '../Loc_modal/Loc_modal'

const LocButton = () => {

  const subArea = useSelector((state) => state.subArea);

  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleModalState = () => {
    setIsModalOpen(true);
  };

  return (
    <div>
        <div className="location-drop">
          <img className='loc_icon' src='/loc_icon.png' alt='loc_icon'/>
          <h2 className='loc_label'>Location: </h2>
          <h1 className='loc_place'>{subArea}</h1>
          <button className='loc_drop' onClick={handleModalState}>
            <img className='drop_img' src='/down-arrow.png' alt="arrown"/>
          </button>
          <Loc_modal isOpen={isModalOpen} onClose={handleCloseModal}/>
        </div>
    </div>
  )
}

export default LocButton;