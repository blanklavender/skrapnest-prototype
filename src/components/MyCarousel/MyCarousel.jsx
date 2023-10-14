import React from 'react';
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from 'react-responsive-carousel';
import './MyCarousel.css'
import { db } from "../../config/firebase";
import { useState, useEffect } from 'react';
import { doc, getDoc, collection } from 'firebase/firestore';

function MyCarousel() {

  const [imageData, setImageData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const imagesRef = doc(db, 'sliderImages', 'slider')
        const docimg = await getDoc(imagesRef);

        if (docimg.exists) {
          const data = docimg.data();

          const imageUrls = [
            data.img1,
            data.img2,
            data.img3,
            data.img4,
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
    <div className='carousel-container'>
      <Carousel
      className='main-slide'
      showThumbs={false}
      showStatus={false}
      autoPlay={true}
      infiniteLoop={true}
      interval={2000}
      >
          <div className='cimg-container'>
              <img src={imageData[0]} height='auto' max-width='100%' margin='0 auto'/>
          </div>
          <div className='cimg-container'>
              <img src={imageData[1]} height='auto' max-width='100%' margin='0 auto'/>
          </div>
          <div className='cimg-container'>
              <img src={imageData[2]} height='auto' max-width='100%' margin='0 auto'/>
          </div>
          <div className='cimg-container'>
              <img src={imageData[3]} height='auto' max-width='100%' margin='0 auto'/>
          </div>
        </Carousel>
    </div>
  )
}

export default MyCarousel