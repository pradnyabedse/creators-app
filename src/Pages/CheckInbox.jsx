
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./CheckInbox.css";

const CheckInbox = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email || "your email address";

  return (
    <div className="inbox-page">
      <div className="inbox-card">
        <div className="inbox-icon">✉</div>

        <h2>Check Your Inbox</h2>

        <p>
          We've sent a password reset link to:
        </p>

        <strong className="inbox-email">{email}</strong>

        <p className="inbox-description">
          Please check your email and follow the link to reset your password.
          If you don't see the email, check your spam folder.
        </p>

        <button onClick={() => navigate("/login")}>
          Back to Log In
        </button>
      </div>
    </div>
  );
};

export default CheckInbox;
