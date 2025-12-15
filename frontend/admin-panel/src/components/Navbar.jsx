

import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBell, faUserCircle, faBars } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";

const Navbar = ({ toggleSidebar }) => {
  const navigate = useNavigate();

  const goToProfile = () => {
    navigate("/profile");
  };

  const goToNotifications = () => {
    navigate("/contact"); // <-- Notification page route
  };

  const handleLogout = () => {
    window.location.href = "http://localhost:5173/login";
    console.log("Logging out...");
    // You can add actual logout logic here
  };

  return (
    <nav
      style={{
        background: "#fff",
        boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
        padding: "12px 24px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "sticky",
        top: 0,
        zIndex: 50,
        borderBottomLeftRadius: "12px",
        borderBottomRightRadius: "12px",
      }}
    >
      {/* Left Section */}
      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        <button
          onClick={toggleSidebar}
          style={{
            fontSize: "20px",
            color: "#5dade2",
            background: "transparent",
            border: "none",
            cursor: "pointer",
            transition: "0.3s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#3498db")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#5dade2")}
        >
          <FontAwesomeIcon icon={faBars} />
        </button>

        <h1
          style={{
            fontSize: "24px",
            fontWeight: "700",
            color: "#5dade2",
            letterSpacing: "1px",
          }}
        >
          EventSphere Admin
        </h1>
      </div>

      {/* Right Section */}
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        {/* Notification Bell */}
        <button
          onClick={goToNotifications} // <-- Click navigates
          style={{
            fontSize: "18px",
            color: "#7f8c8d",
            background: "transparent",
            border: "none",
            cursor: "pointer",
            transition: "0.3s",
            position: "relative",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#5dade2")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#7f8c8d")}
        >
          <FontAwesomeIcon icon={faBell} />
          {/* Notification badge */}
          <span
            style={{
              position: "absolute",
              top: "0px",
              right: "0px",
              width: "10px",
              height: "10px",
              background: "red",
              borderRadius: "50%",
            }}
          ></span>
        </button>

        {/* Profile */}
        <button
          onClick={goToProfile}
          style={{
            fontSize: "22px",
            color: "#7f8c8d",
            background: "transparent",
            border: "none",
            cursor: "pointer",
            transition: "0.3s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#5dade2")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#7f8c8d")}
        >
          <FontAwesomeIcon icon={faUserCircle} />
        </button>

        {/* Logout */}
        <button
          onClick={handleLogout}
          style={{
            padding: "8px 18px",
            background: "linear-gradient(90deg, #a1c4fd, #c2e9fb)",
            border: "none",
            borderRadius: "8px",
            color: "#34495e",
            fontWeight: "600",
            cursor: "pointer",
            transition: "all 0.3s ease",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,0.2)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)")
          }
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
