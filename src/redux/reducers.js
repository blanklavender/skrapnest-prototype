const initialState = {
    subArea: null,
    mumbaiList: [],
    naviMumbaiList: [],
    vendorID: null,
    customDocId: null,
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
      case 'SET_CUSTOM_DOC_ID':
        return {
          ...state, customDocId: action.payload};
      case 'CLEAR_VENDOR_ID':
        return {...state,vendorId: null};
      default:
        return state;
    }
  };
  
  export default rootReducer;