
import React, { useState, useCallback, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Cropper from "react-easy-crop";
import {
  FiUser,
  FiCamera,
  FiX,
  FiZoomIn,
  FiAlertCircle,
} from "react-icons/fi";
import "./ProfileCompletion.css";

const createImage = (url) =>
  new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = url;
  });

const getCroppedImage = async (imageSrc, pixelCrop) => {
  const image = await createImage(imageSrc);
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");

  canvas.width = pixelCrop.width;
  canvas.height = pixelCrop.height;

  context.drawImage(
    image,
    pixelCrop.x,
    pixelCrop.y,
    pixelCrop.width,
    pixelCrop.height,
    0,
    0,
    pixelCrop.width,
    pixelCrop.height
  );

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        reject(new Error("Could not crop image."));
        return;
      }

      resolve(URL.createObjectURL(blob));
    }, "image/jpeg");
  });
};

const ProfileCompletion = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    username: "",
  });

  const [profileImage, setProfileImage] = useState(null);
  const [imageSrc, setImageSrc] = useState(null);
  const [showCropper, setShowCropper] = useState(false);

  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  const [error, setError] = useState("");
  const [uploadError, setUploadError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setUploadError("Invalid file type. Please upload an image.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setUploadError("Image is too large. Please upload an image under 5 MB.");
      e.target.value = "";
      return;
    }

    const previewUrl = URL.createObjectURL(file);

    setImageSrc(previewUrl);
    setCrop({ x: 0, y: 0 });
    setZoom(1);
    setCroppedAreaPixels(null);
    setShowCropper(true);
    setError("");

    e.target.value = "";
  };

  const onCropComplete = useCallback((_, croppedPixels) => {
    setCroppedAreaPixels(croppedPixels);
  }, []);

  const handleSaveCrop = async () => {
    try {
      if (!imageSrc || !croppedAreaPixels) {
        throw new Error("Please select an image area to crop.");
      }

      const croppedImage = await getCroppedImage(
        imageSrc,
        croppedAreaPixels
      );

      if (profileImage) {
        URL.revokeObjectURL(profileImage);
      }

      URL.revokeObjectURL(imageSrc);

      setProfileImage(croppedImage);
      setImageSrc(null);
      setShowCropper(false);
    } catch (err) {
      setShowCropper(false);
      setUploadError("Photo upload failed. Please try again.");
    }
  };

  const handleCancelCrop = () => {
    if (imageSrc) {
      URL.revokeObjectURL(imageSrc);
    }

    setImageSrc(null);
    setShowCropper(false);
    setCroppedAreaPixels(null);
  };

  const handleRetryUpload = () => {
    setUploadError("");

    // Open file picker again.
    fileInputRef.current?.click();
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.firstName.trim() ||
      !formData.lastName.trim() ||
      !formData.username.trim()
    ) {
      setError("Please complete all required fields.");
      return;
    }

    setError("");

    navigate("/dashboard/bookings", {
      state: {
        email: location.state?.email || "",
        mobile: location.state?.mobile || "",
        profile: formData,
        profileImage,
      },
    });
  };

  return (
    <div className="profile-completion-page">
      <div className="profile-completion-card">
        <h2>Complete your profile</h2>

        <p className="profile-subtitle">
          This is how fans will see you.
        </p>

        <label className="profile-upload">
          {profileImage ? (
            <img src={profileImage} alt="Profile preview" />
          ) : (
            <>
              <FiUser />
              <span className="camera-icon">
                <FiCamera />
              </span>
            </>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            hidden
          />
        </label>

        <p className="upload-hint">Upload profile photo</p>

        <form onSubmit={handleSubmit}>
          <div className="profile-name-fields">
            <div>
              <label>First Name</label>
              <input
                type="text"
                name="firstName"
                placeholder="First name"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Last Name</label>
              <input
                type="text"
                name="lastName"
                placeholder="Last name"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <label>Username</label>

          <input
            type="text"
            name="username"
            placeholder="Choose a username"
            value={formData.username}
            onChange={handleChange}
            required
          />

          <p className="username-hint">
            Your username will be visible to fans.
          </p>

          {error && <p className="profile-error">{error}</p>}

          <button type="submit" className="profile-continue-btn">
            Continue
          </button>
        </form>
      </div>

      {/* Image crop modal */}
      {showCropper && (
        <div className="crop-modal-overlay">
          <div className="crop-modal">
            <div className="crop-modal-header">
              <div>
                <h3>Crop your photo</h3>
                <p>Adjust your photo to fit your profile.</p>
              </div>

              <button
                type="button"
                className="crop-close-btn"
                onClick={handleCancelCrop}
              >
                <FiX />
              </button>
            </div>

            <div className="crop-container">
              <Cropper
                image={imageSrc}
                crop={crop}
                zoom={zoom}
                aspect={1}
                cropShape="round"
                showGrid={false}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={onCropComplete}
              />
            </div>

            <div className="crop-zoom-control">
              <FiZoomIn />

              <input
                type="range"
                min={1}
                max={3}
                step={0.1}
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
              />

              <span>{zoom.toFixed(1)}x</span>
            </div>

            <div className="crop-modal-actions">
              <button
                type="button"
                className="crop-cancel-btn"
                onClick={handleCancelCrop}
              >
                Cancel
              </button>

              <button
                type="button"
                className="crop-save-btn"
                onClick={handleSaveCrop}
              >
                Save Photo
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Upload error modal */}
      {uploadError && (
        <div className="upload-error-overlay">
          <div className="upload-error-modal">
            <div className="upload-error-icon">
              <FiAlertCircle />
            </div>

            <h3>Upload Failed</h3>

            <p>{uploadError}</p>

            <div className="upload-error-actions">
              <button
                type="button"
                className="upload-error-cancel"
                onClick={() => setUploadError("")}
              >
                Cancel
              </button>

              <button
                type="button"
                className="upload-error-retry"
                onClick={handleRetryUpload}
              >
                Try Again
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileCompletion;
