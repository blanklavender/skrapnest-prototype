import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import Navbar from "./components/Header/Navbar";
import Home from "./components/Body/Body"; 
import Pickups from "./components/Pickups/Pickups";
import Howitworks from "./components/Howitworks/Howitworks";
import Aboutus from "./components/Aboutus/Aboutus";
import Type from "./components/Type/Type";
import Scrap from "./components/Scrap/Scrap";
import VendorDetails from "./components/Scrap/VendorDetails";
import PlaceOrder from "./components/PlaceOrder/PlaceOrder";
import Summary from "./components/Summary/Summary";
import Signup from "./components/Signup/Signup";
import Login from "./components/Login/Login";
import OrderDetails from "./components/Pickups/OrderDetails";

function App() {
  const vendors = [
    {
      id:1,
      name: 'Jagdish Patel',
      place: 'Nakoda Old Paper Mart',
      imageURL: 'man.png',
      address: 'Bhimashankar CHS, Sector 19, Shop No. 7, Nerul East, Navi Mumbai',
    },
    {
      id:2,
      name: 'Jagdish Patel',
      place: 'Nakoda Old Paper Mart',
      imageURL: 'man.png',
      address: 'Bhimashankar CHS, Sector 19, Shop No. 7, Nerul East, Navi Mumbai',
    },
    {
      id:3,
      name: 'Jagdish Patel',
      place: 'Nakoda Old Paper Mart',
      imageURL: 'man.png',
      address: 'Bhimashankar CHS, Sector 19, Shop No. 7, Nerul East, Navi Mumbai',
    }
  ];
  const materials = [
    {
      id:1,
      item: 'Newspapers',
      imageUrl: '/groupSkrap.png',
    },
    {
      id:2,
      item: 'Plastic',
      imageUrl: '/groupSkrap.png',
    },
    {
      id:3,
      item: 'Cartons',
      imageUrl: '/groupSkrap.png',
    },
    {
      id:4,
      item: 'Iron',
      imageUrl: '/groupSkrap.png',
    },
    {
      id:5,
      item: 'Wood',
      imageUrl: '/groupSkrap.png',
    },
  ];

  const data = [
    { orderId: 1, status: 'scheduled', date: '2023-09-15', details: 'Details for order 1' },
    { orderId: 2, status: 'completed', date: '2023-09-16', details: 'Details for order 2' },
    { orderId: 3, status: 'cancelled', date: '2023-09-17', details: 'Details for order 3' },
  ];

  const [selectedSubArea, setSelectedSubArea] = useState('');

  const handleAreaChange = (selectedSubArea) => {
    setSelectedSubArea(selectedSubArea);
  }

  return (
    <>
      <Router>
      <Navbar/>
        <Routes>
          <Route path="/" element={<Home onPlaceSubmit={handleAreaChange}/>}/>
          <Route path="/signup" element={<Signup/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/pickups" element={<Pickups data={data}/>}/>
          <Route path="/howitworks" element={<Howitworks/>}/>
          <Route path="/aboutus" element={<Aboutus/>}/>
          <Route path="/select" element={<Type selectedSubArea={selectedSubArea}/>}/>
          <Route path="/scrap" element={<Scrap vendors={vendors}/>}/>
          <Route path="/vendor/:id" element={<VendorDetails vendors={vendors} materials={materials}/>}/>
          <Route path="/vendor/place-order" element={<PlaceOrder/>}/>
          <Route path="/vendor/place-order/summary" element={<Summary/>}/>
          <Route path="/order-details/:orderId" element={<OrderDetails/>}/>
        </Routes>
      </Router>
    </>
  );
}

export default App;
