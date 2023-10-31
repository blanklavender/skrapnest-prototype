import React from 'react';
import { db } from "../../config/firebase";
import { useState, useEffect } from 'react';
import { doc, getDoc, collection } from 'firebase/firestore';
import './Howitworks.css';

const Howitworks = () => {

  const [imageData, setImageData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const imagesRef = doc(db, 'howitworks', 'steps')
        const docimg = await getDoc(imagesRef);

        if (docimg.exists) {
          const data = docimg.data();

          const imageUrls = [
            data.step1,
            data.step2
          ];

          setImageData(imageUrls);
        } else {
          console.log('Document not found.');
        }
        setLoading(false);
      } catch (error) {
        console.error('Error fetching images: ', error);
        setLoading(false);
      }
    };

    fetchImages();
  }, []);

  return (
    <div className='how-container'>
      <div>
        <h1 className='headingpad fheading'>How It Works</h1>
      </div>
      <div className="hic-images">
        <img src={imageData[0]} height='auto' max-width='100%' margin='0 auto'/>
        <img src={imageData[1]} height='auto' max-width='100%' margin='0 auto'/>
      </div>
    </div>
  )
}

export default Howitworks
