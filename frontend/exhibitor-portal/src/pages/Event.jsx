
// import React, { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import axios from "axios";
// import Sidebar from "../component/Sidebar";
// import Navbar from "../component/Navbar";

// export default function Events() {
//   const [events, setEvents] = useState([]);
//   const token = localStorage.getItem("token");

//   useEffect(() => {
//     const fetchEvents = async () => {
//       try {
//         const res = await axios.get("http://localhost:3000/events/get", {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         setEvents(res.data);
//       } catch (err) {
//         console.error("Error fetching events:", err.response?.data || err.message);
//       }
//     };
//     fetchEvents();
//   }, [token]);

//   return (
//     <div style={{ display: "flex", height: "100vh", fontFamily: "system-ui, sans-serif" }}>
//       <Sidebar />
//       <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
//         <Navbar />
//         <div style={{ flex: 1, padding: "24px", backgroundColor: "#fdf6ff", overflowY: "auto" }}>
//           <h1 style={{ color: "#1f2937", marginBottom: "24px", fontWeight: 600 }}>Events</h1>

//           <table
//             style={{
//               width: "100%",
//               borderCollapse: "collapse",
//               backgroundColor: "#fff",
//               borderRadius: "8px",
//               overflow: "hidden",
//             }}
//           >
//             <thead style={{ backgroundColor: "#c4b5fd", color: "#1f2937" }}>
//               <tr>
//                 <th style={thStyle}>Title</th>
//                 <th style={thStyle}>Location</th>
//                 <th style={thStyle}>Start Date</th>
//                 <th style={thStyle}>End Date</th>
//                 <th style={thStyle}>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {events.length > 0 ? (
//                 events.map((ev) => (
//                   <tr key={ev._id} style={{ borderBottom: "1px solid #e5e7eb" }}>
//                     <td style={tdStyle}>{ev.title}</td>
//                     <td style={tdStyle}>{ev.location}</td>
//                     <td style={tdStyle}>{new Date(ev.startDate).toLocaleDateString()}</td>
//                     <td style={tdStyle}>{new Date(ev.endDate).toLocaleDateString()}</td>
//                     <td style={tdStyle}>
//                       <Link
//                         to={`/events/${ev._id}`}
//                         style={{
//                           color: "#4f46e5",
//                           fontWeight: 500,
//                           textDecoration: "none",
//                         }}
//                       >
//                         View
//                       </Link>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="5" style={{ padding: "12px", textAlign: "center", color: "#9ca3af" }}>
//                     No events found
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }

// // Styles
// const thStyle = { padding: "12px", textAlign: "left" };
// const tdStyle = { padding: "12px" };



import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Sidebar from "../component/Sidebar";
import Navbar from "../component/Navbar";

export default function Events() {
  const [events, setEvents] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await axios.get("http://localhost:3000/events/get", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        // 🔥 MAIN FIX — same as admin
        const list = Array.isArray(res.data.events) ? res.data.events : [];
        setEvents(list);

      } catch (err) {
        console.error(
          "Error fetching events:",
          err.response?.data || err.message
        );
      }
    };

    fetchEvents();
  }, [token]);

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "system-ui, sans-serif" }}>
      <Sidebar />

      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <Navbar />

        <div
          style={{
            flex: 1,
            padding: "24px",
            backgroundColor: "#fdf6ff",
            overflowY: "auto",
          }}
        >
          <h1
            style={{
              color: "#1f2937",
              marginBottom: "24px",
              fontWeight: 600,
              fontSize: "22px",
            }}
          >
            Events
          </h1>

          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              backgroundColor: "#fff",
              borderRadius: "8px",
              overflow: "hidden",
            }}
          >
            <thead style={{ backgroundColor: "#c4b5fd", color: "#1f2937" }}>
              <tr>
                <th style={thStyle}>Title</th>
                <th style={thStyle}>Location</th>
                <th style={thStyle}>Start Date</th>
                <th style={thStyle}>End Date</th>
                <th style={thStyle}>Action</th>
              </tr>
            </thead>

            <tbody>
              {events.length > 0 ? (
                events.map((ev) => (
                  <tr key={ev._id} style={{ borderBottom: "1px solid #e5e7eb" }}>
                    <td style={tdStyle}>{ev.title}</td>
                    <td style={tdStyle}>{ev.location}</td>
                    <td style={tdStyle}>
                      {new Date(ev.startDate).toLocaleString()}
                    </td>
                    <td style={tdStyle}>
                      {new Date(ev.endDate).toLocaleString()}
                    </td>
                    <td style={tdStyle}>
                      <Link
                        to={`/events/${ev._id}`}
                        style={{
                          color: "#4f46e5",
                          fontWeight: 500,
                          textDecoration: "none",
                        }}
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="5"
                    style={{
                      padding: "14px",
                      textAlign: "center",
                      color: "#9ca3af",
                    }}
                  >
                    No events found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// styles
const thStyle = { padding: "12px", textAlign: "left", fontWeight: 600 };
const tdStyle = { padding: "12px" };
