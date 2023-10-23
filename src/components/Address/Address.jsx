import React, { useState, useEffect } from 'react';
import { db, auth } from '../../config/firebase';
import { doc, addDoc, setDoc, collection, query, where, getDocs } from 'firebase/firestore';
import Breadcrumb from '../Breadcrumb/Breadcrumb';

const Address = () => {

  const [customDocId, setCustomDocId] = useState('');
  const [loading, setLoading] = useState(true);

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
    })
    .catch(error => {
      console.error(error);
    });
  };

  useEffect(() => {
    const user = auth.currentUser;

    if (user) {
        const fetchUserData = async () => {
        const users2Collection = collection(db, 'users2');
        const userQuery = query(users2Collection, where('userId', '==', user.uid));
        const userQuerySnapshot = await getDocs(userQuery);

        if (!userQuerySnapshot.empty) {
        const userData = userQuerySnapshot.docs[0].data();
        const docId = userData.docId;
        setCustomDocId(docId);
        }
    };
    fetchUserData();
    }
  }, [customDocId]);

  useEffect(() => {
    const user = auth.currentUser;
    const fetchData = async () => {
    console.log(user.phoneNumber);
    if(customDocId){
      const addressRef = doc(db, 'users2', customDocId);
      const thatcoll = collection(addressRef, 'address');
      const snap = await getDocs(thatcoll);

      snap.forEach((doc)=>{
        const addressData = doc.data();
        setInputs(addressData);
        setLoading(false);
      })
    }
    };
  
    fetchData();
  }, [customDocId]);

  return (
    <>
    <Breadcrumb/>
    {loading ? (
        <p>Loading...</p>
    ): (
        <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="buildName">Building Name:</label>
        <input
          type="text"
          id="buildName"
          name="buildName"
          value={inputs.buildName}
          onChange={handleInputChange}
        />
      </div>
      <div>
        <label htmlFor="city">City:</label>
        <input
          type="text"
          id="city"
          name="city"
          value={inputs.city}
          onChange={handleInputChange}
        />
      </div>
      <div>
        <label htmlFor="flatNo">Flat No:</label>
        <input
          type="text"
          id="flatNo"
          name="flatNo"
          value={inputs.flatNo}
          onChange={handleInputChange}
        />
      </div>
      <div>
        <label htmlFor="sector">Sector:</label>
        <input
          type="text"
          id="sector"
          name="sector"
          value={inputs.sector}
          onChange={handleInputChange}
        />
      </div>
      <div>
        <label htmlFor="state">State:</label>
        <input
          type="text"
          id="state"
          name="state"
          value={inputs.state}
          onChange={handleInputChange}
        />
      </div>
      <div>
        <label htmlFor="street">Street:</label>
        <input
          type="text"
          id="street"
          name="street"
          value={inputs.street}
          onChange={handleInputChange}
        />
      </div>
      <div>
        <label htmlFor="zipcode">Zip Code:</label>
        <input
          type="text"
          id="zipcode"
          name="zipcode"
          value={inputs.zipcode}
          onChange={handleInputChange}
        />
      </div>
      <button type="submit">Submit</button>
    </form>
    )}
    </>
  );
};

export default Address;
