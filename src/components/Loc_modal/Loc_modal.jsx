import { Link } from 'react-router-dom';
import '../Summary/Modal.css'; 
import '../Loc_modal/Loc_modal.css'
import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setArea } from '../../redux/actions';

function Loc_modal({ isOpen, onClose }) {
  const dispatch = useDispatch();

  const [displayMumbaiAreas, setDisplayMumbaiAreas] = useState(false);
  const [displayNaviMumbaiAreas, setDisplayNaviMumbaiAreas] = useState(false);

  const handleMumbaiClick = () => {
    setDisplayMumbaiAreas(true);
    setDisplayNaviMumbaiAreas(false);
  };

  const handleNaviMumbaiClick = () => {
    setDisplayNaviMumbaiAreas(true);
    setDisplayMumbaiAreas(false); 
  };

  const handleSelectedArea = (area) => {
    dispatch(setArea(area));
    console.log(area);
    onClose();
  }

  const MumbaiList = useSelector((state) => state.mumbaiList);
  const NaviMumbaiList = useSelector((state) => state.naviMumbaiList);

  if (!isOpen) return null;
  return (
    <div className="modal">
      <div className="locmodal-content">
        <h2 className='modal-title'>Change location?</h2>
        <div className="place-buttons">
            <button className='button-next loc-button-modal' 
            onClick={handleMumbaiClick}
            >Mumbai</button>
            <button className='button-next loc-button-modal'
            onClick={handleNaviMumbaiClick}
            > Navi Mumbai</button>
        </div>
        <div className="place-list-container">
            {displayMumbaiAreas && (
                <>
                    <ul className='list-list'>
                        {MumbaiList.map((area, index) => (
                            <button className='place-button' key={index} onClick={() => handleSelectedArea(area)}>
                                {area}
                            </button>
                        ))}
                    </ul>
                </>
            )}
            {displayNaviMumbaiAreas && (
            <>
                <ul className='list-list'>
                    {NaviMumbaiList.map((area, index) => (
                        <button className='place-button' key={index} onClick={() => handleSelectedArea(area)}>
                            {area}
                        </button>
                    ))}
                </ul>
            </>
        )}
        </div>
        <div className="down-arrow">
          <img src="/down-arrow.png"/>
        </div>
      </div>
    </div>
  );
}

export default Loc_modal;
