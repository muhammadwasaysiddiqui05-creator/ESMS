// import React from "react";

// export default function Navbar() {

//   const handleLogout = () => {
//     // Clear auth data
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");

//     console.log("Logging out...");

//     // Redirect to main login app
//     window.location.href = "http://localhost:5173/login";
//   };

//   return (
//     <div
//       style={{
//         height: "60px",
//         background: "linear-gradient(to right, #f3e8ff, #ffffff)",
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "space-between",
//         padding: "0 24px",
//         boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
//       }}
//     >
//       <h2 style={{ margin: 0, color: "#1f2937", fontWeight: 600 }}>
//         Exhibitor Dashboard
//       </h2>

//       <button
//         style={{
//           backgroundColor: "#c4b5fd",
//           border: "none",
//           borderRadius: "6px",
//           padding: "6px 14px",
//           cursor: "pointer",
//           color: "#1f2937",
//           fontWeight: 500,
//           transition: "all 0.2s",
//         }}
//         onMouseEnter={(e) =>
//           (e.currentTarget.style.backgroundColor = "#a78bfa")
//         }
//         onMouseLeave={(e) =>
//           (e.currentTarget.style.backgroundColor = "#c4b5fd")
//         }
//         onClick={handleLogout}
//       >
//         Logout
//       </button>
//     </div>
//   );
// }


// import React from "react";
// import { FaUserCircle } from "react-icons/fa";

// export default function Navbar({ userName }) {
//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");

//     console.log("Logging out...");
//     window.location.href = "http://localhost:5173/login";
//   };

//   return (
//     <div
//       style={{
//         height: "70px",
//         background: "linear-gradient(to right, #f3e8ff, #ffffff)",
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "space-between",
//         padding: "0 32px",
//         boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
//         position: "sticky",
//         top: 0,
//         zIndex: 100,
//       }}
//     >
//       {/* Left: Dashboard Title */}
//       <h2
//         style={{
//           margin: 0,
//           color: "#6b21a8",
//           fontWeight: 700,
//           fontSize: "1.5rem",
//         }}
//       >
//         Exhibitor Dashboard
//       </h2>

//       {/* Right: User Info + Logout */}
//       <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
//         <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
//           <FaUserCircle size={30} color="#6b21a8" />
//           <span style={{ fontWeight: 600, color: "#4b5563" }}>
//             {userName || "Guest"}
//           </span>
//         </div>

//         <button
//           onClick={handleLogout}
//           style={{
//             background: "linear-gradient(135deg, #c4b5fd, #a78bfa)",
//             border: "none",
//             borderRadius: "8px",
//             padding: "8px 16px",
//             color: "#fff",
//             fontWeight: 600,
//             cursor: "pointer",
//             transition: "all 0.2s",
//           }}
//           onMouseEnter={(e) =>
//             (e.currentTarget.style.filter = "brightness(1.1)")
//           }
//           onMouseLeave={(e) =>
//             (e.currentTarget.style.filter = "brightness(1)")
//           }
//         >
//           Logout
//         </button>
//       </div>
//     </div>
//   );
// }








import React from "react";
import { FaUserCircle } from "react-icons/fa";

export default function Navbar({ userName }) {
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <header style={styles.navbar}>
      <h2 style={styles.title}>Exhibitor Dashboard</h2>

      <div style={styles.right}>
        <div style={styles.user}>
          <FaUserCircle size={30} color="#6b21a8" />
          <span>{userName || "Guest"}</span>
        </div>

        <button onClick={handleLogout} style={styles.logout}>
          Logout
        </button>
      </div>
    </header>
  );
}

const styles = {
  navbar: {
    height: 70,
    background: "linear-gradient(to right, #f3e8ff, #ffffff)",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 32px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
  title: {
    margin: 0,
    color: "#6b21a8",
    fontWeight: 700,
  },
  right: {
    display: "flex",
    alignItems: "center",
    gap: 16,
  },
  user: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    fontWeight: 600,
    color: "#4b5563",
  },
  logout: {
    background: "linear-gradient(135deg, #c4b5fd, #a78bfa)",
    border: "none",
    borderRadius: 8,
    padding: "8px 16px",
    color: "#fff",
    fontWeight: 600,
    cursor: "pointer",
  },
};
