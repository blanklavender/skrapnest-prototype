import React from 'react';
import { useState } from 'react';
import { Modal, Button, Dropdown } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import './LocButton.css'

const LocButton = () => {

  const subArea = useSelector((state) => state.subArea);

  return (
    <div>
        <div className="location-drop">
          <img className='loc_icon' src='/loc_icon.png' alt='loc_icon'/>
          <h2 className='loc_label'>Location: </h2>
          <h1 className='loc_place'>{subArea}</h1>
          <button className='loc_drop'>
            <img className='drop_img' src='/down-arrow.png' alt="arrown"/>
          </button>
        </div>
    </div>
  )
}

export default LocButton;