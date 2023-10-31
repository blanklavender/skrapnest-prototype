import React, { useState, useEffect } from 'react';
import { db } from '../../config/firebase';
import { doc, addDoc, setDoc, collection, getDocs } from 'firebase/firestore';
import { useSelector } from 'react-redux';
import './Address.css';
import { toast, Toaster } from "react-hot-toast";
import { useNavigate } from 'react-router-dom';

const Address = () => {

  const customDocId = useSelector((state) => state.customDocId);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const [inputs, setInputs] = useState({
    buildName: '',
    city: '',
    flatNo: '',
    sector: '',
    state: '',
    street: '',
    zipcode: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setInputs((prevInputs) => ({
      ...prevInputs,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const adddocRef = doc(db, "users2", customDocId);
    const addcoll = collection(adddocRef, 'address');
    // const docRef = doc(addcoll);
    // console.log('Form Data:', inputs);

    // setDoc(docRef, inputs)
    // .then(() => {
    //     console.log("Document has been added successfully");
    // })
    // .catch(error => {
    //     console.log(error);
    // })
    getDocs(addcoll)
    .then((querySnapshot) => {
      if (!querySnapshot.empty) {
        // If a document exists, update the first one
        const docRef = querySnapshot.docs[0].ref;
        console.log('Updating existing document:', inputs);
        return setDoc(docRef, inputs, { merge: true });
      } else {
        // If no document exists, create a new one
        console.log('Adding a new document:', inputs);
        return addDoc(addcoll, inputs);
      }
    })
    .then(() => {
      console.log("Document has been added/updated successfully");
      toast.success("Address updated successfully!")
    })
    .catch(error => {
      console.error(error);
    });
  };

  useEffect(() => {
    const fetchData = async () => {

    if(customDocId){
      const addressRef = doc(db, 'users2', customDocId);
      const thatcoll = collection(addressRef, 'address');
      const snap = await getDocs(thatcoll);

      if (!snap.empty) {
        snap.forEach((doc) => {
          const addressData = doc.data();
          setInputs(addressData);
          setLoading(false);
        });
      } else {
        setInputs({
          buildName: '',
          city: '',
          flatNo: '',
          sector: '',
          state: '',
          street: '',
          zipcode: '',
        });
        setLoading(false);
      }
    }
  };

  fetchData();
}, [customDocId]);

  return (
    <>
    {loading ? (
        <p>Loading...</p>
    ): (
      <>
      <Toaster toastOptions={{ duration: 4000 }} />
      <div className='address-container'>
        <form onSubmit={handleSubmit}>
      <div className='address-entity'>
        <label className='address-label' htmlFor="buildName">Building Name:</label>
        <input
          type="text"
          id="buildName"
          name="buildName"
          value={inputs.buildName}
          onChange={handleInputChange}
          className='address-input'
          required
        />
      </div>
      <div className='address-entity'>
        <label className='address-label' htmlFor="city">City:</label>
        <input
          type="text"
          id="city"
          name="city"
          value={inputs.city}
          onChange={handleInputChange}
          className='address-input'
          required
        />
      </div>
      <div className='address-entity'>
        <label className='address-label' htmlFor="flatNo">Flat No:</label>
        <input
          type="text"
          id="flatNo"
          name="flatNo"
          value={inputs.flatNo}
          onChange={handleInputChange}
          className='address-input'
          required
        />
      </div>
      <div className='address-entity'>
        <label className='address-label' htmlFor="sector">Sector:</label>
        <input
          type="text"
          id="sector"
          name="sector"
          value={inputs.sector}
          onChange={handleInputChange}
          className='address-input'
          required
        />
      </div>
      <div className='address-entity'>
        <label className='address-label' htmlFor="state">State:</label>
        <input
          type="text"
          id="state"
          name="state"
          value={inputs.state}
          onChange={handleInputChange}
          className='address-input'
          required
        />
      </div>
      <div className='address-entity'>
        <label className='address-label' htmlFor="street">Street:</label>
        <input
          type="text"
          id="street"
          name="street"
          value={inputs.street}
          onChange={handleInputChange}
          className='address-input'
          required
        />
      </div>
      <div className='address-entity'>
        <label className='address-label' htmlFor="zipcode">Zip Code:</label>
        <input
          type="text"
          id="zipcode"
          name="zipcode"
          value={inputs.zipcode}
          onChange={handleInputChange}
          className='address-input'
          required
        />
      </div>
      <div className="button-line">
      <button className='button-next address-button' type="submit">Submit</button>
      <button  onClick={() => navigate(-1)} className='button-next' type="submit">Go Back</button>
      </div>
    </form>
    </div>
    </>
    )}
    </>
  );
};

export default Address;
