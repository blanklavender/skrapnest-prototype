const initialState = {
    subArea: null,
  };
  
  const rootReducer = (state = initialState, action) => {
    switch (action.type) {
      case 'SET_AREA':
        return { ...state, subArea: action.payload };
      default:
        return state;
    }
  };
  
  export default rootReducer;