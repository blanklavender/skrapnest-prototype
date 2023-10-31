import React, {useState, useEffect} from 'react';
import Breadcrumb from '../Breadcrumb/Breadcrumb';
import './PlaceOrder.css';
import { db, auth } from '../../config/firebase';
import { useNavigate, useParams } from 'react-router-dom';
import { doc, collection, query, where, getDocs, getDoc, getFirestore } from 'firebase/firestore';
import { setVendorID } from '../../redux/actions';
import { useDispatch } from 'react-redux';

const PlaceOrder = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { vendorid } = useParams();
    const [vendorData, setVendorData] = useState();

    const [formData, setFormData] = useState({
        email: "",
        address: "",
        kgRange: "",
        message: "",
        sellTime: "",
    });

    const [inputs, setInputs] = useState({
        buildName: '',
        city: '',
        flatNo: '',
        sector: '',
        state: '',
        street: '',
        zipcode: '',
    });

    const [customDocId, setCustomDocId] = useState();
    const [loading, setLoading] = useState(true);
    
    useEffect(() => {
        const user = auth.currentUser;
    
        if (user) {
            const fetchUserData = async () => {
            const users2Collection = collection(db, 'users2');
            const userQuery = query(users2Collection, where('userId', '==', user.uid));
            const userQuerySnapshot = await getDocs(userQuery);
    
            if (!userQuerySnapshot.empty) {
            const userData = userQuerySnapshot.docs[0].data();
            const docId = userData.docId;
            setCustomDocId(docId);
            }
        };
        fetchUserData();
        }
      }, [customDocId]);
    
    useEffect(() => {
        const fetchData = async () => {

        if(customDocId){
          const addressRef = doc(db, 'users2', customDocId);
          const thatcoll = collection(addressRef, 'address');
          const snap = await getDocs(thatcoll);
    
          snap.forEach((doc)=>{
            const addressData = doc.data();
            setInputs(addressData);
          })
        }
        };
      
        fetchData();
        setLoading(false);
      }, [customDocId]);

    useEffect(() => {
        const fetchVendor = async () => {
          try {
            const db = getFirestore();
            const docRef = doc(db, "vendors", vendorid);
            const docSnap = await getDoc(docRef);
    
            if(docSnap.exists()) {
              setVendorData(docSnap.data());
            } else {
                console.log("Vendor not found");
            }
    
          } 
          catch (error) {
            console.error('Error fetching data: ', error);
          }
        };
        fetchVendor();
      },[vendorid]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
        ...formData,
        [name]: value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const updatedFormData = {
            ...formData,
            vendor: vendorData ? vendorData.name : '', 
            vendoradd: vendorData ? vendorData.add : '', 
            addressData: inputs,
          };
        navigate(`/vendor/${vendorid}/place-order/summary`, { state: updatedFormData });

        dispatch(setVendorID(vendorid));
        
    };

    const handleAddress = (e) => {
        e.preventDefault();
        navigate(`/vendor/${vendorid}/place-order/address`);
    }

  return (
    <>
    <Breadcrumb/>
    <div className="order-container">
        <div className="order-heading">
            <h1 className="fheading">Place Order</h1>
        </div>
        <form onSubmit={handleSubmit}>
            <div className="order-form">
            <div className="form-left">
                <div className="fvendor">
                    <label className="form-label">Selected Vendor:</label>
                    {
                        vendorData? 
                        (<>
                        <h2 className="fvendor-name">{vendorData.name}</h2>
                        <h3 style={{fontWeight:'400'}}>Address: <hr style={{minHeight:'8px', border:'none'}}/>{vendorData.add}</h3>
                        </>)
                        :
                        (<p>Loading...</p>)
                    }
                </div>
                <div className="fentity">
                    <label htmlFor="email" className="form-label">Your Email-ID:</label>
                    <input type="email" 
                    id="email"
                    name="email"
                    pattern="[a-zA-Z0-9._%+-]+@(gmail\.com|hotmail\.com)"
                    value={formData.email}
                    onChange={handleChange}
                    className='po-input'
                    required/>
                </div>
                { !loading ?(
                    <div className="fentity">
                    <label htmlFor="address" className="form-label">Your Address:</label>
                    <div className="smessage-box">
                    {/* <textarea
                    id="address"
                    name="address"
                    // value={formData.address}
                    // onChange={handleChange}
                    className="message-input"
                    disabled={true}
                    required/>   */}

                    { Object.values(inputs).some(value => value !== '')  ? 
                    (
                      <>
                      {inputs.flatNo}, &nbsp;
                      {inputs.buildName}, &nbsp;
                      Sector-{inputs.sector}, &nbsp;
                      {inputs.street}, &nbsp;
                      {inputs.city}, &nbsp;
                      {inputs.state}, &nbsp;
                      {inputs.zipcode} &nbsp;

                      <button className='edit-button' onClick={handleAddress}>Edit Address</button>
                      </>
                    )
                    :
                    (
                      <>
                      <>&nbsp;</>
                      <button className='edit-button' onClick={handleAddress}>Add Address</button>
                      </>
                    )}
                                        
                    </div>
                </div>
                ):(
                    <>Loading....</>
                )}
                
            </div>

            <div className="form-right">
                <div className='fentity'>
                    <label htmlFor="kgRange" className="form-label">Estimated weight range of your scrap items (in kgs) </label>
                    <select className='foption' 
                    id="kgRange"
                    name="kgRange"
                    value={formData.kgRange}
                    onChange={handleChange}
                    required
                    >
                        <option value="">Select range</option>
                        <option value="15-20kgs">15 - 20kgs</option>
                        <option value="20-25kgs">20 - 25kgs</option>
                        <option value="25kgs-more">25kgs or more</option>
                    </select>
                </div>
                <div className='fentity'>
                    <label htmlFor="sellTime" className="form-label">When do you want to sell?</label>
                    <select className='foption'
                    id="sellTime"
                    name="sellTime"
                    value={formData.sellTime}
                    onChange={handleChange}
                    required
                    >
                        <option value="">Select an option</option>
                        <option value="Immediately">Immediately</option>
                        <option value="Within-2-3-days">Within 2-3 days</option>
                    </select>
                </div>
                <div className="fentity">
                    <label className="form-label">Message (if any) </label>
                    <div className="smessage-box2">
                    <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="message-input"
                    />
                     </div>
                </div>
                { Object.values(inputs).some(value => value !== '')  ? 
                    (
                      <>
                      <button type="submit" className='button-next'>Proceed</button>
                      </>
                    )
                    :
                    (
                      <>
                      </>
                    )}
                
            </div>
            </div>
        </form>                   
    </div>
    </>
  )
}

export default PlaceOrder