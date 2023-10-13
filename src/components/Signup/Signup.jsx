import { CgSpinner } from "react-icons/cg";

import React, { useState, useRef } from 'react';
import OtpInput from 'react-otp-input';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import './Signup.css';
import { auth } from '../../config/firebase';
import { getAuth, RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import { toast, Toaster } from "react-hot-toast";

const Signup = () => {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState('');
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showOTP, setShowOTP] = useState(false);

  function onCaptchVerify(){
    if(!window.recaptchaVerifier){

      window.recaptchaVerifier = new RecaptchaVerifier('recaptcha-container', {
        'size': 'invisible',
        'callback': (response) => {
          onSignup();
        } ,
        'expired-callback': () => {},
      },
      auth );
    }
  }

  function onSignup(){
    setLoading(true)
    onCaptchVerify()

    const appVerifier = window.recaptchaVerifier

    const formatPhone = '+'+phone

    signInWithPhoneNumber(auth, formatPhone, appVerifier)
    .then((confirmationResult) => {
      window.confirmationResult = confirmationResult;
      setLoading(false);
      setShowOTP(true);
      toast.success("OTP sended successfully!")
    })
    .catch((error) => {
      console.log(error);
      setLoading(false);
    });
  }

  function onOTPVerify() {
    setLoading(true);
    window.confirmationResult
      .confirm(otp)
      .then(async (res) => {
        console.log(res);
        setUser(res.user);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  } 

  return (
    <div>
      <div className="page-container">
        <Toaster toastOptions = {{ duration: 4000}}/>
        <div className="left-partition">
          <img src="./garbage.png" alt="garbage" className="left-image" />
          <div className="title">
            <h1>Selling scrap</h1>
            <h1>made easy</h1>
          </div>
        </div>
        <div className="signin-right-partition">
          <div id="recaptcha-container"></div>
          { user ? 
          (
            <h1>Login Success</h1>
          ) : 
          (
          <>
            <h2>Sign Up</h2>
            <div className="fentity">
                <label htmlFor="name" className="form-label">Your Name</label>
                <input type="text" 
                id="name"
                name="name"
                placeholder="Enter your name"
                className="signin-name"
                />
            </div>

            <div className="fentity">
                <label htmlFor="name" className="form-label">Phone Number</label>
                <PhoneInput
                country='in'
                onlyCountries={['in']}
                value={phone}
                placeholder='Enter 10 digit number'
                disableDropdown='true'
                countryCodeEditable={false}
                onChange={setPhone}
                searchClass="phone-input"
                />
            </div>

            <button
            onClick={onSignup}
            className='send-otp-button'
            >
            {loading && (
              <CgSpinner size={20} className="mt-1 animate-spin" />
            )}
            Send OTP via SMS
            </button>

            { showOTP ? 
            (
              <>
                <div className="fentity">
                  <label htmlFor="name" className="form-label">Enter OTP</label>
                  <OtpInput
                  value={otp}
                  onChange={setOtp}
                  numInputs={6} 
                  inputType='tel' 
                  shouldAutoFocus={true} 
                  containerStyle="otp-container" 
                  inputStyle="otp-input" 
                  inputContainerStyle="otp-input-container"
                  renderInput={(props) => <input {...props} />}
                  />
                </div>

                <div className="signup-button">
                  <button className='button-next' id='sign-up-button' onClick={onOTPVerify}>Sign Up</button>
                </div>
              </>
            ) : 
            ( 
              <>
                
              </>
            )}

            <div className="login-diverter">
              <p>Not a new user? <a href="/login" className="sign-link">Login</a> Now</p>
            </div>
          </>
          )}        
        </div>
      </div>
    </div>
  );
};

export default Signup;
