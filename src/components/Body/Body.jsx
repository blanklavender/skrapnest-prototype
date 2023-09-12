import React from 'react';
import './Body.css'; // Import your CSS file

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
      <div className="right-partition">
        <h2>Select your location</h2>
        <form>
          <input type="text" placeholder="Search your city" />
          <select>
            <option value="option1">Choose an option</option>
            <option value="option2">Mumbai</option>
            <option value="option3">Navi Mumbai</option>
          </select>
          <button type="submit">Next</button>
        </form>
      </div>
    </div>
  );
}

export default Body;
