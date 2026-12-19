
import React from "react";
import { useNavigate } from "react-router-dom";
import { FiCalendar, FiClock, FiDollarSign } from "react-icons/fi";
import "./Bookings.css";

const Bookings = () => {
  const navigate = useNavigate();

  return (
    <div className="bookings-intro">
      <div className="intro-content">
        <div className="intro-icon">
          <FiCalendar />
        </div>

        <h1>Start accepting bookings</h1>

        <p>
          Connect with your fans through one-on-one calls.
          Set your availability, manage bookings and earn
          by sharing your time and knowledge.
        </p>

        <div className="intro-features">
          <div className="intro-feature">
            <FiClock />
            <span>Set your availability</span>
          </div>

          <div className="intro-feature">
            <FiCalendar />
            <span>Manage your bookings</span>
          </div>

          <div className="intro-feature">
            <FiDollarSign />
            <span>Earn from your sessions</span>
          </div>
        </div>

        <button
          className="get-started-btn"
          onClick={() => navigate("/dashboard/availability")}
        >
          Get Started
        </button>
      </div>
    </div>
  );
};

export default Bookings;
