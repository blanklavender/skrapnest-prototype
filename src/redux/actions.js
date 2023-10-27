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
    });

export const setCustomDocId = (docId) => ({
    type: 'SET_CUSTOM_DOC_ID',
    payload: docId,
    });

export const clearVendorId = () => {
    return {
        type: 'CLEAR_VENDOR_ID',
    };};