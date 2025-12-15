// import React, { useState } from "react";

// export default function Sidebar() {
//   const links = [
//     { name: "Dashboard", path: "/" },
//     { name: "Booths", path: "/booths" },
//     { name: "Events", path: "/events" },
//     { name: "Profile", path: "/profile" },
//   ];

//   const [active, setActive] = useState("/");

//   return (
//     <div
//       style={{
//         width: "220px",
//         height: "100vh",
//         display: "flex",
//         flexDirection: "column",
//         padding: "24px 0",
//         background: "linear-gradient(to bottom, #f3e8ff, #ffffff)", // light purple to white
//         boxShadow: "2px 0 6px rgba(0,0,0,0.05)",
//       }}
//     >
//       {links.map((link, idx) => {
//         const isActive = active === link.path;
//         return (
//           <a
//             key={idx}
//             href={link.path}
//             onClick={() => setActive(link.path)}
//             style={{
//               padding: "12px 24px",
//               margin: "4px 16px",
//               textDecoration: "none",
//               fontWeight: 500,
//               borderRadius: "6px",
//               color: isActive ? "#6b21a8" : "#4b5563", // active: purple, inactive: medium gray
//               backgroundColor: isActive ? "rgba(107,33,168,0.1)" : "transparent",
//               transition: "all 0.2s",
//             }}
//             onMouseEnter={(e) => {
//               if (!isActive) e.currentTarget.style.background = "rgba(107,33,168,0.05)";
//             }}
//             onMouseLeave={(e) => {
//               if (!isActive) e.currentTarget.style.background = "transparent";
//             }}
//           >
//             {link.name}
//           </a>
//         );
//       })}
//     </div>
//   );
// }






import React, { useState, useEffect } from "react";
import { FaUserCircle } from "react-icons/fa";
import axios from "axios";

export default function Sidebar() {
  const links = [
    { name: "Dashboard", path: "/" },
    { name: "Booths", path: "/booths" },
    { name: "Events", path: "/events" },
    { name: "Contact", path: "/Contact" },
    { name: "Profile", path: "/profile" },
  ];

  const [active, setActive] = useState("/");
  const [userName, setUserName] = useState(""); // state to store DB name

  // Fetch user data from backend / API
  useEffect(() => {
  async function fetchUser() {
    try {
      const token = localStorage.getItem("token"); // get token
      const res = await axios.get("http://localhost:3000/auth/profile", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setUserName(res.data.name); // now res.data has logged-in user
    } catch (error) {
      console.error("Error fetching user:", error);
      setUserName("Guest");
    }
  }

  fetchUser();
}, []);


  return (
    <div
      style={{
        width: "220px",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        padding: "24px 0",
        background: "linear-gradient(to bottom, #f3e8ff, #ffffff)",
        boxShadow: "2px 0 6px rgba(0,0,0,0.05)",
      }}
    >
      {/* User info at top */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          padding: "0 16px",
          marginBottom: "24px",
        }}
      >
        <FaUserCircle size={40} color="#6b21a8" />
        <span style={{ marginLeft: "12px", fontWeight: 600, color: "#4b5563" }}>
          {userName || "Loading..."}
        </span>
      </div>

      {/* Sidebar links */}
      {links.map((link, idx) => {
        const isActive = active === link.path;
        return (
          <a
            key={idx}
            href={link.path}
            onClick={() => setActive(link.path)}
            style={{
              padding: "12px 24px",
              margin: "4px 16px",
              textDecoration: "none",
              fontWeight: 500,
              borderRadius: "6px",
              color: isActive ? "#6b21a8" : "#4b5563",
              backgroundColor: isActive ? "rgba(107,33,168,0.1)" : "transparent",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              if (!isActive) e.currentTarget.style.background = "rgba(107,33,168,0.05)";
            }}
            onMouseLeave={(e) => {
              if (!isActive) e.currentTarget.style.background = "transparent";
            }}
          >
            {link.name}
          </a>
        );
      })}
    </div>
  );
}
