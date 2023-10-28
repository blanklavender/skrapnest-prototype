import React from 'react';  
import MyCarousel from '../MyCarousel/MyCarousel';
import Breadcrumb from '../Breadcrumb/Breadcrumb';

function Furniture({vendors}) {

  return (
    <>
    <Breadcrumb />
    <MyCarousel/>  
    <p class="unavail-text furniture-comingsoon">Sit Tight! We're Coming Soon!</p>
    </>  
  )
}

export default Furniture;