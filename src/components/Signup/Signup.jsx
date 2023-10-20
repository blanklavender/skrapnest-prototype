import { FaSpinner } from "react-icons/fa";
import './loading.css';
import React, { useState, useEffect } from 'react';
import OtpInput from 'react-otp-input';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import './Signup.css';
import { toast, Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { setDoc, serverTimestamp, doc } from "firebase/firestore";
import { auth, db } from '../../config/firebase';
import { RecaptchaVerifier, signInWithPhoneNumber, signOut } from "firebase/auth";
import { v4 as uuidv4 } from 'uuid';

const Signup = ({ title }) => {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [showOTP, setShowOTP] = useState(false);
  const [resendDisabled, setResendDisabled] = useState(false);
  const [countdown, setCountdown] = useState(0); 
  const [reCaptchaInstance, setReCaptchaInstance] = useState(null);
  const navigate = useNavigate();

  const startCountdown = () => {
    setResendDisabled(true);

    const timer = setInterval(() => {
      setCountdown((prevCountdown) => prevCountdown - 1);
    }, 1000);

    setTimeout(() => {
      clearInterval(timer);
      setCountdown(0);
      setResendDisabled(false);
    }, 10000); 
  };

  // function onCaptchVerify(){
  //   if(!window.recaptchaVerifier){

  //     window.recaptchaVerifier = new RecaptchaVerifier('recaptcha-container', {
  //       'size': 'invisible',
  //       'callback': (response) => {
  //       } ,
  //       'expired-callback': () => {},
  //     },
  //     auth );
  //   }
  // }

  useEffect(() => {
    // Create the reCAPTCHA verifier when the component mounts
    if (!reCaptchaInstance) {
      const newReCaptchaInstance  = new RecaptchaVerifier('recaptcha-container', {
        'size': 'invisible',
        'callback': (response) => {
          // Handle reCAPTCHA verification success
        },
        'expired-callback': () => {
          // Handle reCAPTCHA verification expiration
        },
      }, auth);
      setReCaptchaInstance(newReCaptchaInstance);
    }
  }, []);


  const handlePhoneAuth = async () => {
    setLoading(true);
    setCountdown(10);

    const formatPhone = '+' + phone;

    signInWithPhoneNumber(auth, formatPhone, reCaptchaInstance)
    .then((confirmationResult) => {
      window.confirmationResult = confirmationResult;
      setLoading(false);
      setShowOTP(true);
      startCountdown();
      toast.success("OTP sended successfully!")
    })
    .catch((error) => {
      console.log(error);
      setLoading(false);
    });
  };

  function generateCustomDocId() {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    const idLength = 20; // You can adjust the length as needed
    let customDocumentId = '';

    for (let i = 0; i < idLength; i++) {
      const randomIndex = Math.floor(Math.random() * characters.length);
      customDocumentId += characters.charAt(randomIndex);
    }

    return customDocumentId;
  }

  var customDocId = generateCustomDocId();

  const handleVerifyOTP = async () => {
    setLoading(true);
    setResendDisabled(true);

    try {
      await window.confirmationResult.confirm(otp);

      // User is signed in here
      const user = auth.currentUser;
      const docRef = doc(db, "users2", customDocId);

      if (title === 'Signup') {
        // Register user's information in the database
        const userData = {
          joinedOn: serverTimestamp(),
          phoneNo: user.phoneNumber,
          name: name, 
          userId: customDocId,
        };

        // const userDoc = doc(dbRef, user.uid);

        setDoc(docRef, userData)
        .then(() => {
          console.log(userData);
        })
        .catch(error => {
            console.log(error);
        })
      }

      setLoading(false);
      navigate("/scrap");

    } catch (error) {

      console.log(error);
      setLoading(false);
      setResendDisabled(false); 

    }
  };

  const handleResendOTP = () => {
    if (!resendDisabled) {
      handlePhoneAuth();
    }
  };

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
          {auth.currentUser ? (
            <>
              <h1>Login Success</h1>
              <button onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              {title === 'Signup' ? (
                <>
                  <h2>Sign Up</h2>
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
                    />
                  </div>
                </>
              ) : (
                <>
                  <h2>Log In</h2>
                </>
              )}

              <div className="fentity">
                <label htmlFor="phoneNumber" className="form-label">Phone Number</label>
                <PhoneInput
                  country="in"
                  onlyCountries={["in"]}
                  value={phone}
                  placeholder="Enter 10 digit number"
                  disableDropdown="true"
                  countryCodeEditable={false}
                  onChange={setPhone}
                  searchClass="phone-input"
                />
              </div>

              <button
                onClick={handlePhoneAuth}
                className="send-otp"
                disabled={resendDisabled}
              >
                {loading && (
                  <div className="spinner-container">
                    <div className="loading-spinner">
                    </div>
                  </div>  
                )}
                Send OTP via SMS
                {resendDisabled && (
                  <span className="timer">({countdown} s)</span>
                )}
              </button>
              {showOTP ? (
                <>
                  <div className="fentity">
                    <label htmlFor="name" className="form-label">Enter OTP</label>
                    <OtpInput
                      value={otp}
                      onChange={setOtp}
                      numInputs={6}
                      inputType="tel"
                      shouldAutoFocus={true}
                      containerStyle="otp-container"
                      inputStyle="otp-input"
                      inputContainerStyle="otp-input-container"
                      renderInput={(props) => <input {...props} />}
                    />
                  </div>
                  <button
                    onClick={handleResendOTP}
                    className="resend-otp-button"
                    disabled={resendDisabled}
                  >
                    Resend OTP
                  </button>
                  <div className="signup-button">
                    <button
                      className="button-next"
                      id="sign-up-button"
                      onClick={handleVerifyOTP}
                    >
                      Sign Up
                    </button>
                  </div>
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
