import React from 'react';
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from 'react-responsive-carousel';
import './MyCarousel.css'

function MyCarousel() {
  return (
    <div>
      <Carousel
      className='main-slide'
      showThumbs={false}
      showStatus={false}
      autoPlay={true}
      infiniteLoop={true}
      interval={2000}
      >
          <div className='cimg-container'>
              <img src="image-1.jpg" height='auto' max-width='100%' margin='0 auto'/>
          </div>
          <div className='cimg-container'>
              <img src="image-2.png" height='auto' max-width='100%' margin='0 auto'/>
          </div>
          <div className='cimg-container'>
              <img src="image-3.jpeg" height='auto' max-width='100%' margin='0 auto'/>
          </div>
        </Carousel>
    </div>
  )
}

export default MyCarousel