import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import DashboardLayout from "./Components/DashboardLayout";

import LandingPage from "./Pages/LandingPage";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import ProfileCompletion from "./Pages/ProfileCompletion";
import OtpVerification from "./Pages/OtpVerification";
import Bookings from "./Pages/Bookings";
import Availability from "./Pages/Availability";
import BookingsDashboard from "./Pages/BookingsDashboard";
import ResetPassword from "./Pages/ResetPassword";
import CheckInbox from "./Pages/CheckInbox";

import Profile from "./Pages/Profile";
import Settings from "./Pages/Settings";
import WebsitePreview from "./Pages/WebsitePreview";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Main Landing Page */}
        <Route path="/" element={<LandingPage />} />

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/profile-completion" element={<ProfileCompletion />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/verify-otp" element={<OtpVerification />} />
        <Route path="/check-inbox" element={<CheckInbox />} />
        <Route
  path="/website-preview"
  element={<WebsitePreview />}
/>
        {/* Dashboard */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Navigate to="bookings" replace />} />

          <Route path="bookings" element={<BookingsDashboard />} />

          <Route path="bookings-intro" element={<Bookings />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
          <Route path="availability" element={<Availability />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
