


import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGauge,
  faCalendar,
  faUser,
  faBullhorn,
  faList,
  faStar,
  faUsers,
  faQuestionCircle,
  faLayerGroup,
  faChalkboard,
  faEnvelope,
  faFire,
} from "@fortawesome/free-solid-svg-icons";
import { Link, useLocation } from "react-router-dom";

// SidebarLink Component
const SidebarLink = ({ to, icon, label }) => {
  const location = useLocation();
  const isActive = location.pathname.toLowerCase() === to.toLowerCase();

  return (
    <Link
      to={to}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "14px",
        padding: "12px 20px",
        margin: "4px 12px",
        textDecoration: "none",
        color: isActive ? "#fff" : "#34495e",
        background: isActive
          ? "linear-gradient(90deg, #a1c4fd, #c2e9fb)"
          : "transparent",
        borderRadius: "10px",
        fontWeight: isActive ? "600" : "500",
        boxShadow: isActive
          ? "0 4px 12px rgba(0,0,0,0.15)"
          : "0 0 0 rgba(0,0,0,0)",
        transition: "all 0.3s ease",
        position: "relative",
      }}
      onMouseEnter={(e) => {
        if (!isActive) {
          e.currentTarget.style.background = "rgba(161,196,253,0.2)";
          e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
          e.currentTarget.style.color = "#5dade2";
        }
      }}
      onMouseLeave={(e) => {
        if (!isActive) {
          e.currentTarget.style.background = "transparent";
          e.currentTarget.style.boxShadow = "0 0 0 rgba(0,0,0,0)";
          e.currentTarget.style.color = "#34495e";
        }
      }}
    >
      {icon && <FontAwesomeIcon icon={icon} />}
      <span>{label}</span>
      {isActive && (
        <span
          style={{
            position: "absolute",
            left: "-6px",
            top: "0",
            bottom: "0",
            width: "4px",
            background: "#5dade2",
            borderRadius: "4px",
            boxShadow: "0 0 8px #5dade2",
          }}
        />
      )}
    </Link>
  );
};

// Sidebar Component
const Sidebar = () => {
  return (
    <div
      style={{
        width: "240px",
        height: "100vh",
        background: "#fff",
        boxShadow: "2px 0px 20px rgba(0,0,0,0.08)",
        display: "flex",
        flexDirection: "column",
        paddingTop: "20px",
        position: "fixed",
        left: 0,
        top: 50,
        overflowY: "auto",
        borderTopRightRadius: "12px",
        borderBottomRightRadius: "12px",
      }}
    >
      <SidebarLink to="/" icon={faGauge} label="Dashboard" />
      <SidebarLink to="/event" icon={faCalendar} label="Events" />
      <SidebarLink to="/user" icon={faUser} label="Users" />
      <SidebarLink to="/announcement" icon={faBullhorn} label="Announcement" />
      <SidebarLink to="/announcementlist" icon={faList} label="Announcement List" />
      <SidebarLink to="/testimonial" icon={faStar} label="Testimonial" />
      <SidebarLink to="/tammember" icon={faUsers} label="Team Member" />
      <SidebarLink to="/faq" icon={faQuestionCircle} label="FAQ" />
      <SidebarLink to="/booth" icon={faChalkboard} label="Booth" />
      <SidebarLink to="/workshop" icon={faChalkboard} label="Workshop" />
      <SidebarLink to="/booking" icon={faEnvelope} label="Booking List" />
      <SidebarLink to="/category" icon={faLayerGroup} label="Category" />
      <SidebarLink to="/speaker" icon={faUser} label="Speaker" />
      <SidebarLink to="/trendingevent" icon={faFire} label="Trending Event" />
    </div>
  );
};

export default Sidebar;
