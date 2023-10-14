// actions.js
export const setArea = (data) => ({
    type: 'SET_AREA',
    payload: data,
    });
  
export const setMumbaiList = (mumbaiList) => ({
    type: 'SET_MLIST',
    payload: mumbaiList,
    });

export const setNaviMumbaiList = (naviMumbaiList) => ({
    type: 'SET_NMLIST',
    payload: naviMumbaiList,
    });

export const setVendorID = (vendorid) => ({
    type: 'SET_VID',
    payload: vendorid,
})