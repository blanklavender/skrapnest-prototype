import { FaSpinner } from "react-icons/fa";
import './loading.css';
import React, { useState } from 'react';
import OtpInput from 'react-otp-input';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import './Signup.css';
import { auth, db } from '../../config/firebase';
import { serverTimestamp } from "firebase/firestore";
import { getAuth, RecaptchaVerifier, signInWithPhoneNumber, signOut } from "firebase/auth";
import { useAuth } from "../../hooks/useAuth";
import { toast, Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Signup = ({ title }) => {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState('');
  const [name, setName] = useState('');
  const user = useAuth();
  const [loading, setLoading] = useState(false);
  const [showOTP, setShowOTP] = useState(false);
  const [resendDisabled, setResendDisabled] = useState(false);
  const [countdown, setCountdown] = useState(0); // Countdown in seconds
  const navigate = useNavigate();

  const startCountdown = () => {
    setResendDisabled(true);
    setCountdown(10); // 10 seconds (adjust as needed)

    const timer = setInterval(() => {
      setCountdown((prevCountdown) => prevCountdown - 1);
    }, 1000);

    setTimeout(() => {
      clearInterval(timer);
      setCountdown(0);
      setResendDisabled(false);
    }, 10000); // 10 seconds in milliseconds
  };

  const onCaptchaVerify = () => {
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier('recaptcha-container', {
        'size': 'invisible',
        'callback': (response) => {
          handlePhoneAuth();
        },
        'expired-callback': () => {},
      }, auth);
      
      // Verify the reCAPTCHA
      window.recaptchaVerifier.verify()
        .then((widgetId) => {
          // Successfully verified
        })
        .catch((error) => {
          // Handle error
          console.error("reCAPTCHA verification error:", error);
        });
    }
  };

  const handlePhoneAuth = async () => {
    setLoading(true);
    setCountdown(0);

    onCaptchaVerify();

    const formatPhone = '+' + phone;

    try {
      const confirmationResult = await signInWithPhoneNumber(auth, formatPhone, window.recaptchaVerifier);
      window.confirmationResult = confirmationResult;
      setLoading(false);
      setShowOTP(true);
      startCountdown();
      toast.success("OTP sent successfully!");
    } catch (error) {
      if (error.code === "auth/too-many-requests") {
        toast.error("Too many sign-up events. Please try again later.");
      } else {
        console.error(error);
      }
      setLoading(false);
    }
  };

  const handleVerifyOTP = async () => {
    setLoading(true);
    setResendDisabled(true);

    try {
      await window.confirmationResult.confirm(otp);

      // User is signed in at this point
      const user = auth.currentUser;
      const timestamp =  serverTimestamp();

      if (title === 'Signup') {
        // Register user's information in the database
        const userData = {
          joinedOn: FieldValue.serverTimestamp(),
          phoneNumber: user.phoneNumber,
          name: name, 
          userId: user.uid,
        };
  
        // Log the user data for debugging
        console.log(userData);
  
        // Save user data to the database
        await db.collection("users").doc(user.uid).set(userData);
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
          <div className="right-box">
          <div id="recaptcha-container"></div>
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
              <div className="login-diverter">
                <p>Not a new user? <a href="/login" className="sign-link">Login</a> Now</p>
              </div>
            </>
          )}
        </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
