
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiMail, FiPhone, FiUser } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";
import "./Login.css";

const Login = () => {
  const navigate = useNavigate();

  const [useMobile, setUseMobile] = useState(false);
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [error, setError] = useState("");

  const handleContinue = (e) => {
    e.preventDefault();

    if (useMobile) {
      if (!/^[6-9]\d{9}$/.test(mobile)) {
        setError("Please enter a valid 10-digit mobile number.");
        return;
      }

      setError("");

      navigate("/verify-otp", {
        state: { mobile, mode: "login" },
      });

      return;
    }

    const normalizedEmail = email.trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    const accounts = JSON.parse(
      localStorage.getItem("creatorAccounts") || "[]"
    );

    const accountExists = accounts.some(
      (account) => account.email === normalizedEmail
    );

    setError("");

    if (accountExists) {
      navigate("/signup", {
        state: {
          email: normalizedEmail,
          mode: "login",
        },
      });
    } else {
      navigate("/signup", {
        state: {
          email: normalizedEmail,
          mode: "signup",
        },
      });
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <FiUser />
        </div>

        <h2>Welcome to Creators.app</h2>

        <p className="auth-subtitle">
          Please sign in or sign up below.
        </p>

        <form onSubmit={handleContinue}>
          <div className="auth-label-row">
            <label>
              {useMobile ? "Mobile Number" : "Email"}
            </label>

            <button
              type="button"
              className="mobile-toggle"
              onClick={() => {
                setUseMobile(!useMobile);
                setError("");
              }}
            >
              {useMobile ? <FiMail /> : <FiPhone />}
              {useMobile ? "Use Email" : "Use Mobile Number"}
            </button>
          </div>

          <div className="auth-input-wrapper">
            {useMobile ? <FiPhone /> : <FiMail />}

            <input
              type={useMobile ? "tel" : "email"}
              placeholder={
                useMobile ? "Enter mobile number" : "you@email.com"
              }
              value={useMobile ? mobile : email}
              onChange={(e) => {
                if (useMobile) {
                  setMobile(e.target.value);
                } else {
                  setEmail(e.target.value);
                }

                setError("");
              }}
            />
          </div>

          {error && <p className="auth-error">{error}</p>}

          <button
            type="submit"
            className="auth-primary-btn"
            disabled={useMobile ? !mobile.trim() : !email.trim()}
          >
            Continue with {useMobile ? "Mobile" : "Email"}
          </button>
        </form>

        <div className="auth-forgot-password">
          <button
            type="button"
            onClick={() => navigate("/reset-password")}
          >
            Forgot Password?
          </button>
        </div>

        <div className="auth-divider">
          <span>OR</span>
        </div>

        <button
          className="social-login-btn"
          type="button"
          onClick={() =>
            setError("Google sign-in will be connected later.")
          }
        >
          <FcGoogle />
          Sign in with Google
        </button>

        <button
          className="social-login-btn"
          type="button"
          onClick={() =>
            setError("Apple sign-in will be connected later.")
          }
        >
          <FaApple />
          Sign in with Apple
        </button>
      </div>
    </div>
  );
};

export default Login;
