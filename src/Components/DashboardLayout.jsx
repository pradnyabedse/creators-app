
import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";
import "./DashboardLayout.css";

const DashboardLayout = () => {
  const location = useLocation();
  console.log("location",location)

  const getPageTitle = () => {
    if (location.pathname.includes("availability")) {
      return "Availability & Pricing";
    }

    if (location.pathname.includes("bookings")) {
      return "Bookings";
    }

    if (location.pathname.includes("profile")) {
      return "Profile";
    }

    if (location.pathname.includes("settings")) {
      return "Settings";
    }

    return "Dashboard";
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <div className="dashboard-main">
        <Header title={getPageTitle()} />

        <main className="dashboard-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
