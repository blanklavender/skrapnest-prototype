const initialState = {
    subArea: null,
    mumbaiList: [],
    naviMumbaiList: [],
    vendorID: null,
  };
  
  const rootReducer = (state = initialState, action) => {
    switch (action.type) {
      case 'SET_AREA':
        return { ...state, subArea: action.payload };
      case 'SET_MLIST':
        return {...state, mumbaiList: action.payload};
      case 'SET_NMLIST':
        return {...state, naviMumbaiList: action.payload};
      case 'SET_VID':
        return {...state, vendorID: action.payload};
      default:
        return state;
    }
  };
  
  export default rootReducer;