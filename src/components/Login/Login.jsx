import React, { useState, useRef } from 'react';
import OtpInput from 'react-otp-input';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import './Login.css';

const Login = () => {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState('');

  return (
    <div>
      <div className="page-container">
        <div className="left-partition">
          <img src="./garbage.png" alt="garbage" className="left-image" />
          <div className="title">
            <h1>Selling scrap</h1>
            <h1>made easy</h1>
          </div>
        </div>
        <div className="signin-right-partition">
          <h2>Login</h2>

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
              />
          </div>

          <div className="fentity">
              <label htmlFor="name" className="form-label">Enter OTP</label>
              <OtpInput
              value={otp}
              onChange={setOtp}
              numInputs={4} 
              inputType='tel' 
              shouldAutoFocus={true} 
              containerStyle="otp-container" 
              inputStyle="otp-input" 
              inputContainerStyle="otp-input-container"
              renderInput={(props) => <input {...props} />}
              />
          </div>

          <div className="signup-button">
            <button className='button-next'>Login</button>
          </div>

          <div className="login-diverter">
            <p>Are you new here?<a href="/signup" className="sign-link"> Sign Up</a> Now</p>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default Login;
