
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  FiLock,
  FiEye,
  FiEyeOff,
  FiArrowLeft,
} from "react-icons/fi";
import "./Signup.css";

const Signup = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isLogin = location.state?.mode === "login";

  const [email, setEmail] = useState(location.state?.email || "");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const normalizedEmail = email.trim().toLowerCase();

    const accounts = JSON.parse(
      localStorage.getItem("creatorAccounts") || "[]"
    );

    if (isLogin) {
      const existingAccount = accounts.find(
        (account) =>
          account.email === normalizedEmail &&
          account.password === password
      );

      if (!existingAccount) {
        setError("Invalid email or password.");
        return;
      }

      localStorage.setItem(
        "loggedInUser",
        JSON.stringify(existingAccount)
      );

      navigate("/dashboard/bookings", { replace: true });
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (!/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
      setError("Use at least one uppercase letter and one number.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const accountExists = accounts.some(
      (account) => account.email === normalizedEmail
    );

    if (accountExists) {
      setError("This email is already registered. Please sign in.");
      return;
    }

    const newAccount = {
      email: normalizedEmail,
      password,
    };

    localStorage.setItem(
      "creatorAccounts",
      JSON.stringify([...accounts, newAccount])
    );

    setError("");

    navigate("/profile-completion", {
      state: { email: normalizedEmail },
    });
  };

  return (
    <div className="signup-page">
      <div className="signup-card">

        <button
          className="signup-back-btn"
          type="button"
          onClick={() => navigate("/login")}
        >
          <FiArrowLeft /> Back
        </button>

        <h2>
          {isLogin ? "Welcome back!" : "Create a password"}
        </h2>

        <p className="signup-subtitle">
          {isLogin
            ? "Sign in to continue to your account."
            : "You're creating a new Creators.app account."}
        </p>

        <form onSubmit={handleSubmit}>
          <label>Email</label>

          <div className="signup-input">
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              required
            />
          </div>

          <label>Password</label>

          <div className="signup-input">
            <FiLock />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              required
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>

          {!isLogin && (
            <>
              <label>Confirm password</label>

              <div className="signup-input">
                <FiLock />

                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    setError("");
                  }}
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                >
                  {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>

              <p className="password-hint">
                Password must have at least 8 characters, one uppercase
                letter and one number.
              </p>
            </>
          )}

          {error && <p className="signup-error">{error}</p>}

          <button
            type="submit"
            className="signup-submit-btn"
            disabled={
              !email.trim() ||
              !password.trim() ||
              (!isLogin && !confirmPassword.trim())
            }
          >
            {isLogin ? "Sign In" : "Create Account"}
          </button>
        </form>

      </div>
    </div>
  );
};

export default Signup;
