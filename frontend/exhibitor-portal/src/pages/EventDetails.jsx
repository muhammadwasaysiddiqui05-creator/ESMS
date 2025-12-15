










// // // src/pages/EventDetail.jsx
// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import axios from "axios";
// import Sidebar from "../component/Sidebar";
// import Navbar from "../component/Navbar";

// export default function EventDetail() {
//   const { id } = useParams();
//   const [event, setEvent] = useState({});
//   const [boothRequestStatus, setBoothRequestStatus] = useState(null); // null, "pending", "approved", "rejected"
//   const [loading, setLoading] = useState(true);
//   const token = localStorage.getItem("token");
//   const userId = localStorage.getItem("userId"); // ensure userId is stored at login

//   useEffect(() => {
//     const fetchEvent = async () => {
//       try {
//         const res = await axios.get(`http://localhost:3000/events/${id}`, {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         setEvent(res.data);

//         // Check if exhibitor already requested a booth
//         if (res.data.booths?.length > 0) {
//           const myBooth = res.data.booths.find((b) => b.exhibitor === userId);
//           if (myBooth) setBoothRequestStatus(myBooth.status);
//         }
//         setLoading(false);
//       } catch (err) {
//         console.error("Error fetching event:", err.response?.data || err.message);
//         setLoading(false);
//       }
//     };

//     fetchEvent();
//   }, [id, token, userId]);

//   const requestBooth = async () => {
//     try {
//       const res = await axios.post(
//         "http://localhost:3000/api/booths",
//         {
//           eventId: id,
//           boothNumber: `B-${Math.floor(Math.random() * 1000)}`,
//           name: "My Booth",
//           size: "3x3",
//         },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       alert("Booth request sent! Waiting for admin approval.");
//       setBoothRequestStatus("pending");
//     } catch (err) {
//       console.error("Error requesting booth:", err.response?.data || err.message);
//       alert("Failed to request booth");
//     }
//   };

//   if (loading) return <div style={{ padding: "24px" }}>Loading event...</div>;

//   return (
//     <div style={{ display: "flex", height: "100vh", fontFamily: "system-ui, sans-serif" }}>
//       {/* Sidebar */}
//       <Sidebar />

//       {/* Main content */}
//       <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
//         <Navbar />
//         <div style={{ padding: "24px", backgroundColor: "#f3f4f6", flex: 1 }}>
//           <div style={{ backgroundColor: "#ffffff", padding: "24px", borderRadius: "8px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
//             <h1 style={{ color: "#1f2937", marginBottom: "16px" }}>{event.title}</h1>
//             <p>{event.description}</p>
//             <p><strong>Location:</strong> {event.location}</p>
//             <p><strong>Theme:</strong> {event.theme}</p>
//             <p><strong>Start:</strong> {new Date(event.startDate)?.toLocaleDateString()}</p>
//             <p><strong>End:</strong> {new Date(event.endDate)?.toLocaleDateString()}</p>
//             <p><strong>Capacity:</strong> {event.capacity}</p>

//             {/* Booth Request Section */}
//             <div style={{ marginTop: "24px" }}>
//               {boothRequestStatus === "approved" && (
//                 <button style={styles.approved} disabled>Booth Approved ✅</button>
//               )}
//               {boothRequestStatus === "pending" && (
//                 <button style={styles.pending} disabled>Booth Request Pending ⏳</button>
//               )}
//               {boothRequestStatus === "rejected" && (
//                 <button style={styles.rejected} disabled>Booth Request Rejected ❌</button>
//               )}
//               {!boothRequestStatus && (
//                 <button style={styles.assign} onClick={requestBooth}>Assign Booth</button>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// // Button styles
// const styles = {
//   approved: {
//     padding: "10px 20px",
//     backgroundColor: "#10b981",
//     color: "#fff",
//     border: "none",
//     borderRadius: "6px",
//   },
//   pending: {
//     padding: "10px 20px",
//     backgroundColor: "#f59e0b",
//     color: "#fff",
//     border: "none",
//     borderRadius: "6px",
//   },
//   rejected: {
//     padding: "10px 20px",
//     backgroundColor: "#ef4444",
//     color: "#fff",
//     border: "none",
//     borderRadius: "6px",
//   },
//   assign: {
//     padding: "10px 20px",
//     backgroundColor: "#4f46e5",
//     color: "#fff",
//     border: "none",
//     borderRadius: "6px",
//     cursor: "pointer",
//   },
// };









import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Sidebar from "../component/Sidebar";
import Navbar from "../component/Navbar";

export default function EventDetail() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [boothRequestStatus, setBoothRequestStatus] = useState(null);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/events/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const eventData = res.data.event;
        setEvent(eventData);

        // Check if user already has a booth
        if (eventData?.booths?.length > 0) {
          const myBooth = eventData.booths.find(
            (b) => b.exhibitor.toString() === userId
          );
          if (myBooth) setBoothRequestStatus(myBooth.status);
        }

        setLoading(false);
      } catch (err) {
        console.error("Error fetching event:", err.response?.data || err.message);
        alert("Failed to fetch event: " + (err.response?.data?.message || err.message));
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id, token, userId]);

  const formatDate = (date) => {
    if (!date) return "N/A";
    return new Date(date).toLocaleDateString();
  };

  const requestBooth = async () => {
    try {
      const payload = {
        eventId: id,
        exhibitor: userId, // Add exhibitor field
        boothNumber: `B-${Math.floor(Math.random() * 1000)}`,
        name: "My Booth",
        size: "3x3",
      };

      console.log("Booth request payload:", payload);

      const res = await axios.post(
        "http://localhost:3000/api/booths/create",
        payload,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      console.log("Booth request response:", res.data);

      // Update local state immediately
      setBoothRequestStatus("pending");
      setEvent((prev) => ({
        ...prev,
        booths: [...(prev.booths || []), { exhibitor: userId, status: "pending" }],
      }));

      alert("Booth request sent! Waiting for admin approval.");
    } catch (err) {
      console.error("Booth request error:", err.response?.data || err.message);
      alert("Failed to request booth: " + (err.response?.data?.message || err.message));
    }
  };

  if (loading) return <div style={{ padding: "24px" }}>Loading event...</div>;
  if (!event) return <div style={{ padding: "24px" }}>Event not found</div>;

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "system-ui" }}>
      <Sidebar />

      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <Navbar />

        <div style={{ padding: "24px", backgroundColor: "#f3f4f6", flex: 1 }}>
          <div style={{ background: "#fff", padding: "24px", borderRadius: "8px" }}>
            <h1>{event.title}</h1>
            <p>{event.description}</p>
            <p><strong>Location:</strong> {event.location}</p>
            <p><strong>Theme:</strong> {event.theme}</p>
            <p><strong>Start:</strong> {formatDate(event.startDate)}</p>
            <p><strong>End:</strong> {formatDate(event.endDate)}</p>
            <p><strong>Capacity:</strong> {event.capacity}</p>

            <div style={{ marginTop: "20px" }}>
              {!boothRequestStatus && (
                <button style={styles.assign} onClick={requestBooth}>
                  Assign Booth
                </button>
              )}
              {boothRequestStatus === "pending" && (
                <button style={styles.pending} disabled>Pending ⏳</button>
              )}
              {boothRequestStatus === "approved" && (
                <button style={styles.approved} disabled>Approved ✅</button>
              )}
              {boothRequestStatus === "rejected" && (
                <button style={styles.rejected} disabled>Rejected ❌</button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  approved: { background: "#10b981", color: "#fff", padding: "10px", borderRadius: "6px" },
  pending: { background: "#f59e0b", color: "#fff", padding: "10px", borderRadius: "6px" },
  rejected: { background: "#ef4444", color: "#fff", padding: "10px", borderRadius: "6px" },
  assign: { background: "#4f46e5", color: "#fff", padding: "10px", borderRadius: "6px", cursor: "pointer" },
};
