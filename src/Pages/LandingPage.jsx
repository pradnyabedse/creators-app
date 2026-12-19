
import React from "react";
import { useNavigate } from "react-router-dom";
import "./LandingPage.css";

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      <header className="landing-header">
        <div className="landing-logo">Creators.app</div>
        <div>
           <button
          className="landing-login-btn"
          onClick={() => navigate("/login")}
        >
          Sign In
        </button>

            <button
          className="landing-secondary-login-btn"
          onClick={() => navigate("/login")}
        >
         Join as a Creator
        </button>
        </div>
       
         
      </header>

      <main className="landing-main">
        <section className="landing-hero">
          <h1>Lo-Fi Dummy Headline Goes Here</h1>

          <p>
            Connect with your fans through meaningful
            conversations. Share your knowledge, build
            connections and grow your creator community.
          </p>

          <div className="landing-hero-actions">
            <button
              className="landing-primary-btn"
              onClick={() => navigate("/login")}
            >
              Get Started
            </button>

            <button
              className="landing-secondary-btn"
              onClick={() => navigate("/login")}
            >
              Learn More
            </button>
          </div>
        </section>

        <section className="landing-image-section">
          <div className="landing-image-placeholder">
            <span>Image / Content Placeholder</span>
          </div>
        </section>
      </main>

      <footer className="landing-footer">
        <p>© 2026 Creators.app. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
