
import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  FiCalendar,
  FiClock,
  FiUser,
  FiSettings,
} from "react-icons/fi";
import "./Sidebar.css";

const menuItems = [
  {
    name: "Bookings",
    path: "/dashboard/bookings",
    icon: FiCalendar,
  },
  {
    name: "Availability & Pricing",
    path: "/dashboard/availability",
    icon: FiClock,
  },
  {
    name: "Profile",
    path: "/dashboard/profile",
    icon: FiUser,
  },
  {
    name: "Settings",
    path: "/dashboard/settings",
    icon: FiSettings,
  },
];

function Sidebar() {
  const location = useLocation();

const handleNavigation = (event, path) => {
  if (location.pathname === "/dashboard/availability") {
    event.preventDefault();

    window.dispatchEvent(
      new CustomEvent("availability:request-navigation", {
        detail: path,
      })
    );
  }
};
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <h2>CreatorHub</h2>
      </div>

      <nav className="sidebar-menu">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={(event) => handleNavigation(event, item.path)}
              className={({ isActive }) =>
                isActive ? "sidebar-link active" : "sidebar-link"
              }
            >
              <Icon />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;
