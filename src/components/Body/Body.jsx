import React from 'react';
import './Body.css';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { db } from "../../config/firebase";
import { getDocs, collection } from 'firebase/firestore';
import { useDispatch } from 'react-redux';
import { setArea, setMumbaiList, setNaviMumbaiList } from '../../redux/actions';


function Body() {

  const [cityAList, setCityAList] = useState([]);
  const [cityBList, setCityBList] = useState([]);
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedSubArea, setSelectedSubArea] = useState('');

  const dispatch = useDispatch();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const subAreasRef = collection(db, 'SubAreas');
        const snapshot = await getDocs(subAreasRef);

        snapshot.forEach((doc) => {
          const data = doc.data();
          if (data.city === 'Mumbai') {
            setCityAList((prevSet) => new Set([...prevSet, data.name])); 
          } else if (data.city === 'Navi Mumbai') {
            setCityBList((prevSet) => new Set([...prevSet, data.name])); 
          }
        });
      } catch (error) {
        console.error('Error fetching data: ', error);
      }
    };

    fetchData();
  }, []);

  const handleCityChange = (e) => {
    const selectedCity = e.target.value;
    setSelectedCity(selectedCity); 
  };

  const handleSubAreaChange = (e) => {
    const selectedSubArea = e.target.value;
    setSelectedSubArea(selectedSubArea);
    dispatch(setArea(selectedSubArea));
  }


    const mumbaiList = [...cityAList];
    const naviMumbaiList = [...cityBList];
  
  const handleListValues = () => {
    dispatch(setMumbaiList(mumbaiList))
    dispatch(setNaviMumbaiList(naviMumbaiList))
  }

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
          <select onChange={handleCityChange}>
            <option value="">Choose your city</option>
            <option value="Mumbai">Mumbai</option>
            <option value="Navi Mumbai">Navi Mumbai</option>
          </select>
          {selectedCity === 'Mumbai' && (
            <>
              <select onChange={handleSubAreaChange}>
                <option value="">Choose your area</option>
                {mumbaiList.map((item, index) => (
                  <option key={index} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </>
          )}
          {selectedCity === 'Navi Mumbai' && (
            <>
              <select onChange={handleSubAreaChange}>
                <option value="">Choose your area</option>
                {naviMumbaiList.map((item, index) => (
                  <option key={index} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </>
          )}
          
          <Link to="/select">
          <button 
          type="submit" 
          className='button-next'
          onClick={handleListValues}
          disabled= {!selectedCity || !selectedSubArea}
          >Next</button>
          </Link>
        </form>
      </div>
    </div>
  );
}

export default Body;
