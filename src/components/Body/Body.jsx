import React from 'react';
import './Body.css'; // Import your CSS file
import { Link } from 'react-router-dom';

function Body() {
  return (
    <div className="page-container">
      <div className="left-partition">
        <img src="./garbage.png" alt="garbage" className="left-image" />
        <div className="title">
          <h1>Selling scrap</h1>
          <h1>made easy</h1>
        </div>
      </div>
      <div className="bod-right-partition">
        <h2>Select your location</h2>
        <form>
          <select>
            <option value="option1">Choose your city</option>
            <option value="option2">Mumbai</option>
            <option value="option3">Navi Mumbai</option>
          </select>
          <select>
            <option value="option1">Choose your area</option>
            <option value="option2">Mumbai</option>
            <option value="option3">Navi Mumbai</option>
          </select>
          <Link to="/select">
          <button type="submit" className='button-next'>Next</button>
          </Link>
        </form>
      </div>
    </div>
  );
}

export default Body;
