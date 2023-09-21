import React from 'react';
import { useLocation } from 'react-router-dom';
import Breadcrumb from '../Breadcrumb/Breadcrumb';

const Summary = () => {
  const location = useLocation();
  const formData = location.state;

  if (!formData) {
    return <div>No data to display.</div>;
  }

  return (
    <div>
      <Breadcrumb/>
      <h2>Submitted Data</h2>
      <p>Email: {formData.email}</p>
      <p>Address: {formData.address}</p>
      <p>Selected KG Range: {formData.kgRange}</p>
    </div>
  );
};

export default Summary;
