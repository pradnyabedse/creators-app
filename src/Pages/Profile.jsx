
import React, { useState } from "react";
import { FiCamera, FiUser, FiMail, FiPhone, FiEdit2 } from "react-icons/fi";
import "./Profile.css";

const Profile = () => {
  const [profile, setProfile] = useState({
    firstName: "Pradnya",
    lastName: "Bedse",
    username: "pradnya",
    email: "pradnya@example.com",
    mobile: "",
  });

  const [photo, setPhoto] = useState("");
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage("Please select a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage("Image size must be less than 5 MB.");
      return;
    }

    setPhoto(URL.createObjectURL(file));
    setMessage("");
  };

  const handleSave = () => {
    setEditing(false);
    setMessage("Profile updated successfully!");
  };

  return (
    <div className="profile-page">
      <div className="profile-heading">
        <div>
          <h1>My Profile</h1>
          <p>Manage your personal information and profile details.</p>
        </div>

        <button
          className="profile-edit-btn"
          onClick={() => {
            setEditing(!editing);
            setMessage("");
          }}
        >
          <FiEdit2 />
          {editing ? "Cancel" : "Edit Profile"}
        </button>
      </div>

      <div className="profile-card">
        <div className="profile-photo-section">
          <div className="profile-avatar">
            {photo ? (
              <img src={photo} alt="Profile" />
            ) : (
              <FiUser />
            )}
          </div>

          <div className="profile-photo-info">
            <h3>Profile Photo</h3>
            <p>Upload a profile picture (maximum 5 MB).</p>

            {editing && (
              <label className="profile-upload-btn">
                <FiCamera /> Change Photo
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  hidden
                />
              </label>
            )}
          </div>
        </div>

        <div className="profile-divider" />

        <h3 className="profile-section-title">Personal Information</h3>

        <div className="profile-form-grid">
          <div className="profile-field">
            <label>First Name</label>
            <input
              name="firstName"
              value={profile.firstName}
              onChange={handleChange}
              disabled={!editing}
            />
          </div>

          <div className="profile-field">
            <label>Last Name</label>
            <input
              name="lastName"
              value={profile.lastName}
              onChange={handleChange}
              disabled={!editing}
            />
          </div>

          <div className="profile-field">
            <label>Username</label>
            <input
              name="username"
              value={profile.username}
              onChange={handleChange}
              disabled={!editing}
            />
          </div>

          <div className="profile-field">
            <label>Email Address</label>
            <div className="profile-input-icon">
              <FiMail />
              <input
                name="email"
                type="email"
                value={profile.email}
                onChange={handleChange}
                disabled={!editing}
              />
            </div>
          </div>

          <div className="profile-field">
            <label>Mobile Number</label>
            <div className="profile-input-icon">
              <FiPhone />
              <input
                name="mobile"
                value={profile.mobile}
                onChange={handleChange}
                disabled={!editing}
                placeholder="Enter mobile number"
              />
            </div>
          </div>
        </div>

        {message && <p className="profile-message">{message}</p>}

        {editing && (
          <div className="profile-actions">
            <button className="profile-save-btn" onClick={handleSave}>
              Save Changes
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
