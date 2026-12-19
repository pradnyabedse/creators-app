
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ResetPassword.css";

const ResetPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    navigate("/check-inbox", { state: { email } });
  };

  return (
    <div className="reset-page">
      <div className="reset-card">
        <div className="reset-avatar">✉</div>

        <h2>Reset Password</h2>
        <p>Enter your email address and we'll send you a reset link.</p>

        <form onSubmit={handleSubmit}>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
            }}
          />

          {error && <span className="reset-error">{error}</span>}

          <button type="submit">Send Reset Link</button>
        </form>

        <button
          className="reset-back"
          onClick={() => navigate("/login")}
        >
          Back to Log In
        </button>
      </div>
    </div>
  );
};

export default ResetPassword;
