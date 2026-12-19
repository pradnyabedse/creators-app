
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiBell,
  FiChevronDown,
  FiLogOut,
} from "react-icons/fi";
import "./Header.css";

const Header = ({ title }) => {
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    setShowDropdown(false);
    navigate("/login", { replace: true });
  };

  return (
    <header className="dashboard-header">
      <div className="header-title">
        <h2>{title}</h2>
      </div>

      <div className="header-actions">
        <button className="notification-btn">
          <FiBell />
        </button>

        <div className="header-profile-wrapper">
          <button
            type="button"
            className="header-profile"
            onClick={() => setShowDropdown(!showDropdown)}
          >
            <div className="profile-avatar">P</div>

            <div className="profile-info">
              <span className="profile-name">Pradnya</span>
              <span className="profile-role">Creator</span>
            </div>

            <FiChevronDown />
          </button>

          {showDropdown && (
            <div className="header-dropdown">
              <button
                type="button"
                onClick={handleLogout}
              >
                <FiLogOut />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
