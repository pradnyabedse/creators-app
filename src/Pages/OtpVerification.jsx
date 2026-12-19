import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./OtpVerification.css";

const OtpVerification = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const mobile = location.state?.mobile || "";

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");

  const handleChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;

    const updatedOtp = [...otp];
    updatedOtp[index] = value;
    setOtp(updatedOtp);
    setError("");

    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }
  };

  const handleVerify = (e) => {
    e.preventDefault();

    const enteredOtp = otp.join("");

    if (enteredOtp.length !== 6) {
      setError("Please enter the complete 6-digit OTP.");
      return;
    }

    // Frontend demo: accept any six-digit OTP.
    navigate("/profile-completion", {
      state: { mobile },
    });
  };

  return (
    <div className="otp-page">
      <div className="otp-card">
        <div className="otp-icon">✉</div>

        <h2>Verify Your Mobile Number</h2>

        <p>
          We've sent a verification code to
          <strong> {mobile || "your mobile number"}</strong>
        </p>

        <form onSubmit={handleVerify}>
          <div className="otp-inputs">
            {otp.map((digit, index) => (
              <input
                key={index}
                id={`otp-${index}`}
                type="text"
                inputMode="numeric"
                maxLength="1"
                value={digit}
                onChange={(e) => handleChange(e.target.value, index)}
              />
            ))}
          </div>

          {error && <p className="otp-error">{error}</p>}

          <button type="submit" className="otp-verify-btn">
            Verify & Continue
          </button>
        </form>

        <p className="otp-resend">
          Didn't receive the code? <button type="button"onClick={() => navigate("/verify-otp")} >Resend OTP</button>
        </p>

        <button
          className="otp-back-btn"
          onClick={() => navigate("/login")}
        >
          Back to Login
        </button>
      </div>
    </div>
  );
};

export default OtpVerification;