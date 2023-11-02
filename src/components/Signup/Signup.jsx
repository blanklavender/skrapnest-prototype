import './loading.css';
import React, { useState, useEffect, useRef } from 'react';
import './Signup.css';
import { toast, Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { setDoc, serverTimestamp, doc, query, collection, where, getDocs } from "firebase/firestore";
import { auth, db } from '../../config/firebase';
import { RecaptchaVerifier, signInWithPhoneNumber, signOut } from "firebase/auth";
import { useDispatch } from "react-redux";
import { setCustomDocId } from '../../redux/actions';

const Signup = ({ title }) => {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [showOTP, setShowOTP] = useState(false);
  const [resendDisabled, setResendDisabled] = useState(true);
  const [countdown, setCountdown] = useState(0); 
  const [reCaptchaInstance, setReCaptchaInstance] = useState(null);
  const [sendOtp, setSendOtp] = useState(true);
  const [signload, setSignload] = useState(false);
  const [loginState, setLoginState] = useState(false);
  const [labelDisable, setLabelDisable] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();


  const startCountdown = () => {
    setResendDisabled(true);

    const timer = setInterval(() => {
      setCountdown((prevCountdown) => prevCountdown - 1);
    }, 1000);

    setTimeout(() => {
      clearInterval(timer);
      setCountdown(0);
      setResendDisabled(false);
    }, 60000); 
  };


  useEffect(() => {
    if (!reCaptchaInstance) {
      const newReCaptchaInstance  = new RecaptchaVerifier('recaptcha-container', {
        'size': 'invisible',
        'callback': (response) => {
        },
        'expired-callback': () => {
        },
      }, auth);
      setReCaptchaInstance(newReCaptchaInstance);
    }
  }, []);

  const handlePhoneAuth = async () => {
    setLoading(true);
    setCountdown(60);
    setLabelDisable(true);

    const formatPhone = '+91' + phone;

    signInWithPhoneNumber(auth, formatPhone, reCaptchaInstance)
    .then((confirmationResult) => {
      window.confirmationResult = confirmationResult;
      setLoading(false);
      setShowOTP(true);
      startCountdown();
      toast.success("OTP sended successfully!")
      setSendOtp(false);
    })
    .catch((error) => {
      console.log(error);
      if (error.code === "auth/invalid-phone-number") {
        toast.error("Invalid phone number. Please enter a valid phone number.");
      } else {
        toast.error("An error occurred while sending the OTP.");
      }
      setLoading(false);
    });
  };

  function generateCustomDocId() {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    const idLength = 20; 
    let customDocumentId = '';

    for (let i = 0; i < idLength; i++) {
      const randomIndex = Math.floor(Math.random() * characters.length);
      customDocumentId += characters.charAt(randomIndex);
    }

    return customDocumentId;
  }

  const handleVerifyOTP = async () => {
    setResendDisabled(true);
    setSignload(true);

    try {
      await window.confirmationResult.confirm(otp);

      const user = auth.currentUser;
      
      if (title === 'Signup') {

        const customDocId = generateCustomDocId();
        dispatch(setCustomDocId(customDocId));

        const docRef = doc(db, "users2", customDocId);

        const userQuery = query(collection(db, "users2"), where("phoneNo", "==", user.phoneNumber));
        const userQuerySnapshot = await getDocs(userQuery);

        if (userQuerySnapshot.size === 0) {
          // The user does not exist
          const userData = {
            joinedOn: serverTimestamp(),
            phoneNo: user.phoneNumber,
            name: name, 
            userId: user.uid,
            docId: customDocId,
          };
  
          setDoc(docRef, userData)
          .then(() => {
            console.log(userData);
            navigate("/select");
            setLoading(false);
          })
          .catch(error => {
              console.log(error);
          })
        }
        else {
          toast.error("User already exists. Please login.");
          setLoading(false);
          signOut(auth)
            .then(() => {
              auth.currentUser = null;
              navigate("/login");
              setShowOTP(false);
              setResendDisabled(false); 
              setOtp('');
              setPhone('+91');
              setSendOtp(true);
            })
            .catch((error) => {
              console.error("Logout error:", error);
          }); 
        }
      }

      else {
      // check if the user exists
      const userQuery = query(collection(db, "users2"), where("phoneNo", "==", user.phoneNumber));
      const userQuerySnapshot = await getDocs(userQuery);

      if (userQuerySnapshot.size === 0) {
        // does not exist
        toast.error("User does not exist. Please sign up.");
        setLoading(false);
        signOut(auth)
          .then(() => {
            auth.currentUser = null;
            navigate("/signup");
            setShowOTP(false);
            setResendDisabled(false); 
            setOtp('');
          })
          .catch((error) => {
            console.error("Logout error:", error);
        });
      } else {
        // The user exists
        
      const users2Collection = collection(db, 'users2');
      const userQuery = query(users2Collection, where('userId', '==', user.uid));
      const userQuerySnapshot = await getDocs(userQuery);

      if (!userQuerySnapshot.empty) {
      const userData = userQuerySnapshot.docs[0].data();
      const docId = userData.docId;
      dispatch(setCustomDocId(docId));
    }

      navigate("/select");
      setLoading(false);
      }
      
    }}
    catch (error) {

      console.log(error);
      setLoading(false);
      setResendDisabled(false); 

    }
    setSignload(false);
  };

  const handleResendOTP = () => {
    if (!resendDisabled) {
      handlePhoneAuth();
    }
  };

  useEffect(() => {
    if (countdown > 0) {
      setResendDisabled(true);
      const timer = setInterval(() => {
        setCountdown(prevCountdown => (prevCountdown - 1));
      }, 1000);
      return () => clearInterval(timer);
    } else {
      setResendDisabled(false);
    }
  }, [countdown]);

  const handleLogout = () => {
    signOut(auth)
      .then(() => {
        auth.currentUser = null;
        navigate("/login");
        setShowOTP(false);
      })
      .catch((error) => {
        console.error("Logout error:", error);
      });
  };
  
  const inputRefs = Array(6).fill(0).map((_, i) => useRef(null));

  const handleOtpChange = (index, value) => {
    setOtp((prevOtp) => {
      const updatedOtp = prevOtp.split('');
      updatedOtp[index] = value;
      return updatedOtp.join('');
    });

    // Move to the next input box
    if (value && index < 5) {
      inputRefs[index + 1].current.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && index > 0 && !otp[index]) {
      // Move to the previous input box on Backspace if the current box is empty
      inputRefs[index - 1].current.focus();
    }
  };

  return (
    <div>
      <div className="page-container">
        <Toaster toastOptions={{ duration: 4000 }} />
        <div className="left-partition">
          <img src="./garbage.png" alt="garbage" className="left-image" />
          <div className="title">
            <h1>Selling scrap</h1>
            <h1>made easy</h1>
          </div>
        </div>
        <div className="signin-right-partition">
        <div id="recaptcha-container"></div>
          <div className="right-box">
          {loginState ? (
            <>
              <h1>Login Success, <br style={{height:'20px'}}></br> Loading...</h1>
            </>
          ) : (
            <>
              {title === 'Signup' ? (
                <>
                  <h1 style={{ marginBottom: '40px'}}>Sign Up</h1>
                  <div className="fentity">
                    <label htmlFor="name" className="form-label">Your Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={name}
                      onChange={(e)=> setName(e.target.value)}
                      placeholder="Enter your name"
                      className="signin-name"
                      disabled={labelDisable}
                    />
                  </div>
                </>
              ) : (
                <>
                  <h1 style={{ marginBottom: '40px'}}>Login</h1>
                </>
              )}
                
              <div className="fentity lessPadding">
                <label className="form-label">Phone Number</label>
                <div className="phone-container">
                  <div className="india-tag">
                    <p>+91</p>
                  </div>
                  <input
                      type="tel"
                      placeholder="Enter your phone number"
                      maxLength={10}
                      onChange={(e)=> setPhone(e.target.value)}
                      className="signin-name phone-width"
                      disabled={labelDisable}
                    />
                </div>
              </div>

              {sendOtp ? 
              (
                <div className="send-otp-container">
                <button
                onClick={handlePhoneAuth}
                className="send-otp"
                >
                  {loading && (
                    <div className="spinner-container">
                      <div className="loading-spinner">
                      </div>
                    </div>  
                  )}
                  Send OTP via SMS
                </button>
                </div>
              )
              : (
                null
              )}
              
              {showOTP ? (
                <>
                  <div className="fentity lesstopPadding">
                    <label className="form-label extratopmargin">Enter OTP</label>
                    <div className="otp-container">
                    {Array.from({ length: 6 }, (_, index) => (
                        <input
                          key={index}
                          type="text"
                          maxLength={1}
                          value={otp[index] || ''}
                          onChange={(e) => handleOtpChange(index, e.target.value)}
                          onKeyDown={(e) => handleKeyDown(e, index)}
                          ref={inputRefs[index]}
                          className='otp-box'
                        />
                      ))}
                    </div>
                  </div>
                  <button
                    onClick={handleResendOTP}
                    className="send-otp"
                    disabled={resendDisabled}
                  >
                    {loading && (
                    <div className="spinner-container">
                      <div className="loading-spinner">
                      </div>
                    </div>  
                  )}
                    Resend OTP
                    {resendDisabled && (
                    <span className="timer">({countdown} s)</span>
                    )}
                  </button>
                  {title === 'Signup' ? 
                  (
                    <button
                      className="button-next leftZero signup-button"
                      id="sign-up-button"
                      onClick={handleVerifyOTP}
                    >
                      {signload && (
                        <div className="spinner-container">
                          <div className="loading-spinner">
                          </div>
                        </div>  
                      )}
                      Sign Up
                    </button>
                  )
                  :
                  (
                    <button
                      className="button-next leftZero signup-button"
                      id="sign-up-button"
                      onClick={handleVerifyOTP}
                    >
                      {signload && (
                        <div className="spinner-container">
                          <div className="loading-spinner">
                          </div>
                        </div>  
                      )}
                      Login
                    </button>
                  )}
                    
                </>
              ) : null}
              {title === 'Signup' ? (
              <div className="login-diverter">
                <p>Not a new user? <a href="/login" className="sign-link">Login</a> Now</p>
              </div>
              ):(
                <div className="login-diverter">
                <p>Are you new here? <a href="/signup" className="sign-link">Sign Up</a> Now</p>
              </div>
              )}
            </>
          )}
        </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
