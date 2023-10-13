import React from 'react';
import { useState } from 'react';
import { Modal, Button, Dropdown } from 'react-bootstrap';
import { useSelector } from 'react-redux';

const LocButton = () => {

  const subArea = useSelector((state) => state.subArea);


  return (
    <div>
        <div className="location-drop">
          <img src='/loc_icon.png' alt='loc_icon'/>
          <h2>Location: </h2>
          <h1>{subArea}</h1>
        </div>
    </div>
  )
}

export default LocButton;