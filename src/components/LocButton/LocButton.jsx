import React from 'react';
import { useState } from 'react';
import { Modal, Button, Dropdown } from 'react-bootstrap';

const LocButton = () => {

  return (
    <div>
        <div className="location-drop">
          <img src='/loc_icon.png' alt='loc_icon'/>
          <h2>Location: </h2>
          <h1></h1>
        </div>
    </div>
  )
}

export default LocButton;