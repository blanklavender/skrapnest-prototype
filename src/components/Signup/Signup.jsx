import React, { useState, useRef } from 'react';
import OtpInput from 'react-otp-input';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import './Signup.css';

const Signup = () => {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState('');

  return (
    <div className="container">
        <div>
          <h2>Sign In</h2>
          <PhoneInput
            country='in'
            onlyCountries={['in']}
            value={phone}
            onChange={setPhone}

          />
          <OtpInput
          value={otp}
          onChange={setOtp}
          numInputs={4} // Number of OTP input boxes
          isInputNum={true} // Allow only numeric input
          shouldAutoFocus={true} // Automatically focus the first input box
          containerStyle="otp-container" // Customize container styling
          inputStyle="otp-input" // Customize input box styling
          inputContainerStyle="otp-input-container" // Customize input box container styling
          renderInput={(props) => <input {...props} />}
        />
        </div>
    </div>
  );
};

export default Signup;
