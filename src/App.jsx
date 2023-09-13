import React from "react";
import { BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import Navbar from "./components/Header/Navbar";
import Home from "./components/Body/Body"; 
import Pickups from "./components/Pickups/Pickups";
import Howitworks from "./components/Howitworks/Howitworks";
import Aboutus from "./components/Aboutus/Aboutus";

function App() {
  return (
    <>
      <Router>
      <Navbar/>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/pickups" element={<Pickups/>}/>
          <Route path="/howitworks" element={<Howitworks/>}/>
          <Route path="/aboutus" element={<Aboutus/>}/>
        </Routes>
      </Router>
    </>
  );
}

export default App;
