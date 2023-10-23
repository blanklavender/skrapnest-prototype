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
import PlaceOrder from "./components/PlaceOrder/PlaceOrder";
import Summary from "./components/Summary/Summary";
import Signup from "./components/Signup/Signup";
import OrderDetails from "./components/Pickups/OrderDetails";
import { Provider } from "react-redux";
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from './redux/store';
import Address from "./components/Address/Address";

function App() {
  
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

  return (
    <>
    <Provider store={store}>
    <PersistGate loading={null} persistor={persistor}>
      <Router>
      <Navbar/>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/signup" element={<Signup title='Signup'/>}/>
          <Route path="/login" element={<Signup title='Login'/>}/>
          <Route path="/pickups" element={<Pickups data={data}/>}/>
          <Route path="/howitworks" element={<Howitworks/>}/>
          <Route path="/aboutus" element={<Aboutus/>}/>
          <Route path="/select" element={<Type/>}/>
          <Route path="/scrap" element={<Scrap/>}/>
          <Route path="/vendor/:vendorid" element={<VendorDetails materials={materials}/>}/>
          <Route path="/vendor/:vendorid/place-order" element={<PlaceOrder/>}/>
          <Route path="/vendor/:vendorid/place-order/summary" element={<Summary/>}/>
          <Route path="/order-details/:orderId" element={<OrderDetails/>}/>
          <Route path="/vendor/:vendorid/place-order/address" element={<Address/>}/>
        </Routes>
      </Router>
    </PersistGate>
    </Provider>
    </>
  );
}

export default App;
