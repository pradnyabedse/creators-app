
import React, { useState } from "react";
import { FiLock, FiBell, FiGlobe, FiMail } from "react-icons/fi";
import "./Settings.css";

const Settings = () => {
  const [notifications, setNotifications] = useState({
    email: true,
    booking: true,
    reminders: false,
  });

  const [passwords, setPasswords] = useState({
    current: "",
    newPassword: "",
    confirm: "",
  });

  const [message, setMessage] = useState("");

  const handleNotificationChange = (name) => {
    setNotifications((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  const handlePasswordChange = (e) => {
    setPasswords((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSave = () => {
    if (
      passwords.current ||
      passwords.newPassword ||
      passwords.confirm
    ) {
      if (!passwords.current || !passwords.newPassword || !passwords.confirm) {
        setMessage("Please fill in all password fields.");
        return;
      }

      if (passwords.newPassword.length < 8) {
        setMessage("New password must contain at least 8 characters.");
        return;
      }

      if (passwords.newPassword !== passwords.confirm) {
        setMessage("New password and confirm password do not match.");
        return;
      }
    }

    setMessage("Settings saved successfully!");
    setPasswords({ current: "", newPassword: "", confirm: "" });
  };

  return (
    <div className="settings-page">
      <div className="settings-heading">
        <h1>Settings</h1>
        <p>Manage your account preferences and notifications.</p>
      </div>

      <div className="settings-card">
        <div className="settings-section-heading">
          <FiBell />
          <div>
            <h3>Notifications</h3>
            <p>Choose which notifications you want to receive.</p>
          </div>
        </div>

        <div className="settings-option">
          <div>
            <h4>Email Notifications</h4>
            <p>Receive updates and announcements through email.</p>
          </div>
          <input
            type="checkbox"
            checked={notifications.email}
            onChange={() => handleNotificationChange("email")}
          />
        </div>

        <div className="settings-option">
          <div>
            <h4>Booking Notifications</h4>
            <p>Get notified when someone books a session.</p>
          </div>
          <input
            type="checkbox"
            checked={notifications.booking}
            onChange={() => handleNotificationChange("booking")}
          />
        </div>

        <div className="settings-option">
          <div>
            <h4>Session Reminders</h4>
            <p>Receive reminders before your upcoming sessions.</p>
          </div>
          <input
            type="checkbox"
            checked={notifications.reminders}
            onChange={() => handleNotificationChange("reminders")}
          />
        </div>
      </div>

      <div className="settings-card">
        <div className="settings-section-heading">
          <FiLock />
          <div>
            <h3>Change Password</h3>
            <p>Update your account password.</p>
          </div>
        </div>

        <div className="settings-password-fields">
          <input
            type="password"
            name="current"
            placeholder="Current Password"
            value={passwords.current}
            onChange={handlePasswordChange}
          />

          <input
            type="password"
            name="newPassword"
            placeholder="New Password"
            value={passwords.newPassword}
            onChange={handlePasswordChange}
          />

          <input
            type="password"
            name="confirm"
            placeholder="Confirm New Password"
            value={passwords.confirm}
            onChange={handlePasswordChange}
          />
        </div>
      </div>

      <div className="settings-card">
        <div className="settings-section-heading">
          <FiGlobe />
          <div>
            <h3>Regional Preferences</h3>
            <p>Manage your language and regional settings.</p>
          </div>
        </div>

        <div className="settings-option">
          <div>
            <h4>Language</h4>
            <p>Choose your preferred language.</p>
          </div>
          <select defaultValue="English">
            <option>English</option>
            <option>Hindi</option>
          </select>
        </div>
      </div>

      {message && <p className="settings-message">{message}</p>}

      <div className="settings-save-area">
        <button onClick={handleSave}>Save Settings</button>
      </div>
    </div>
  );
};

export default Settings;
