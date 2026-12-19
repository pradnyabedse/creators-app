
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./WebsitePreview.css";

const WebsitePreview = () => {
  const navigate = useNavigate();

  const [selectedColor, setSelectedColor] = useState("purple");
  const [selectedFont, setSelectedFont] = useState("Geist");

  const colors = [
    { name: "Purple", value: "purple", color: "#6135f5" },
    { name: "Charcoal", value: "charcoal", color: "#292929" },
    { name: "Orange", value: "orange", color: "#f45b16" },
    { name: "Red", value: "red", color: "#e52e2e" },
  ];

  const fonts = ["Geist", "Figtree", "DM Sans", "Urbanist"];

  const handleComplete = () => {
    localStorage.setItem(
      "creatorWebsiteSettings",
      JSON.stringify({ selectedColor, selectedFont })
    );
    navigate("/dashboard/bookings");
  };

  const handleSkip = () => {
    navigate("/dashboard/bookings");
  };

  return (
    <div className="website-preview-page">
      <div className="website-preview-heading">
        <h1>Here's your website</h1>
        <p>
          Preview and customize the look — you can always change this later.
        </p>
      </div>

      <div className="website-preview-content">
        <div className="website-preview-window">
          <div className="browser-bar">
            <span></span>
            <span></span>
            <span></span>
            <small>creators.app/yourname</small>
          </div>

          <div
            className={`creator-website theme-${selectedColor}`}
            style={{ fontFamily: selectedFont }}
          >
            <nav className="creator-preview-nav">
              <strong>Home</strong>
              <span>Exclusive</span>
              <div>
                <span>Log In</span>
                <button>Join</button>
              </div>
            </nav>

            <div className="creator-preview-layout">
              <aside className="creator-preview-profile">
                <div className="creator-preview-photo">A</div>
                <h3>Your Creator Name</h3>
                <p>
                  Share your knowledge, connect with your community and
                  create meaningful experiences.
                </p>
                <button>Send Enquiry</button>
                <button className="connect-preview-btn">Connect</button>

                <h4>Highlights</h4>
                <div className="highlight-preview">
                  <span>Yoga</span>
                  <span>Travel</span>
                  <span>Q&A</span>
                </div>
              </aside>

              <main className="creator-preview-feed">
                <h3>Recent</h3>
                <div className="preview-post-image">
                  Your content preview
                </div>
                <p>Welcome to my creator community!</p>
                <small>Share updates with your followers.</small>

                <div className="preview-post-image second">
                  Exclusive content preview
                </div>
              </main>

              <aside className="creator-preview-right">
                <div className="preview-event-card">
                  <small>UPCOMING EVENT</small>
                  <h3>Live Q&A: Building a Community</h3>
                  <button>Set Reminder</button>
                </div>

                <h4>Subscriptions</h4>
                <div className="preview-subscription">
                  <strong>Community</strong>
                  <p>₹199 / month</p>
                  <button>Subscribe</button>
                </div>
                <div className="preview-subscription">
                  <strong>Inner Circle</strong>
                  <p>₹599 / month</p>
                  <button>Subscribe</button>
                </div>
              </aside>
            </div>
          </div>
        </div>

        <div className="website-customize-panel">
          <h2>Make it yours</h2>
          <p>Pick a look for your site. You can change this anytime.</p>

          <h4>Color</h4>
          <div className="preview-color-options">
            {colors.map((item) => (
              <button
                key={item.value}
                className={`preview-color-option ${
                  selectedColor === item.value ? "selected" : ""
                }`}
                onClick={() => setSelectedColor(item.value)}
              >
                <span style={{ backgroundColor: item.color }}></span>
                <small>{item.name}</small>
              </button>
            ))}
          </div>

          <h4>Font</h4>
          <div className="preview-font-options">
            {fonts.map((font) => (
              <button
                key={font}
                className={selectedFont === font ? "selected" : ""}
                onClick={() => setSelectedFont(font)}
                style={{ fontFamily: font }}
              >
                Aa&nbsp; {font}
              </button>
            ))}
          </div>

          <div className="preview-customize-info">
            <p>▣ Post exclusive content for your subscribers</p>
            <p>▣ Sell memberships and one-off unlocks</p>
            <p>↗ Replace every other bio link with this one</p>
          </div>
        </div>
      </div>

      <div className="website-preview-actions">
        <button className="complete-website-btn" onClick={handleComplete}>
          Complete Building the Website
        </button>
        <button className="skip-dashboard-btn" onClick={handleSkip}>
          Skip to Dashboard
        </button>
      </div>
    </div>
  );
};

export default WebsitePreview;
