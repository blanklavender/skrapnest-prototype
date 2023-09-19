import React from "react";
import { BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import Navbar from "./components/Header/Navbar";
import Home from "./components/Body/Body"; 
import Pickups from "./components/Pickups/Pickups";
import Howitworks from "./components/Howitworks/Howitworks";
import Aboutus from "./components/Aboutus/Aboutus";
import Type from "./components/Type/Type";
import Scrap from "./components/Scrap/Scrap";
import VendorDetails from "./components/Scrap/VendorDetails";

function App() {
  const vendors = [
    {
      id:1,
      name: 'Jagdish Patel',
      place: 'Nakoda Old Paper Mart',
      imageURL: 'man.png',
    },
    {
      id:2,
      name: 'Jagdish Patel',
      place: 'Nakoda Old Paper Mart',
      imageURL: 'man.png',
    },
    {
      id:3,
      name: 'Jagdish Patel',
      place: 'Nakoda Old Paper Mart',
      imageURL: 'man.png',
    }
  ];
  return (
    <>
      <Router>
      <Navbar/>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/pickups" element={<Pickups/>}/>
          <Route path="/howitworks" element={<Howitworks/>}/>
          <Route path="/aboutus" element={<Aboutus/>}/>
          <Route path="/select" element={<Type/>}/>
          <Route path="/scrap" element={<Scrap vendors={vendors}/>}/>
          <Route path="/vendor/:id" element={<VendorDetails vendors={vendors}/>}/>
        </Routes>
      </Router>
    </>
  );
}

export default App;
