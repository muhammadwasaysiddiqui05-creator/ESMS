// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import Navbar from "../component/Navbar";
// import Sidebar from "../component/Sidebar";

// export default function Booths() {
//   const [booths, setBooths] = useState([]);
//   const [selectedBooth, setSelectedBooth] = useState(null);
//   const token = localStorage.getItem("token");
//   const userRole = localStorage.getItem("role");

//   const [formData, setFormData] = useState({
//     eventName: "",
//     eventType: "",
//     description: "",
//     expectedAudience: "",
//     preferredDate: "",
//     alternateDate: "",
//     startTime: "",
//     endTime: "",
//     venueType: "",
//     venueAddress: "",
//     boothCount: "",
//     boothSize: "",
//     tables: "",
//     chairs: "",
//     budgetRange: "",
//     paymentPreference: "",
//     organizerName: localStorage.getItem("name") || "",
//     email: localStorage.getItem("email") || "",
//     phone: "",
//     boothId: "",
//     boothNumber: "",
//     boothSizeSelected: "",
//     status: "pending",
//   });

//   useEffect(() => {
//     fetchBooths();
//   }, []);

//   const fetchBooths = async () => {
//     try {
//       const res = await axios.get("http://localhost:3000/api/booths", {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setBooths(res.data);
//     } catch (err) {
//       console.error("Error fetching booths:", err.response?.data || err.message);
//     }
//   };

//   // const updateStatus = async (boothId, status) => {
//   //   try {
//   //     await axios.put(
//   //       `http://localhost:3000/api/booths/${boothId}`,
//   //       { status },
//   //       { headers: { Authorization: `Bearer ${token}` } }
//   //     );
//   //     fetchBooths();
//   //   } catch (err) {
//   //     console.error("Error updating booth status:", err.response?.data || err.message);
//   //   }
//   // };


// const updateStatus = async (boothId, status) => {
//   try {
//     await axios.put(
//       `http://localhost:3000/api/booths/${boothId}`,
//       { status },
//       { headers: { Authorization: `Bearer ${token}` } }
//     );

//     // Update status locally for instant UI change
//     setBooths(prev =>
//       prev.map(b => (b._id === boothId ? { ...b, status } : b))
//     );

//     // If modal is open for this booth, update its status too
//     if (selectedBooth && selectedBooth._id === boothId) {
//       setSelectedBooth(prev => ({ ...prev, status }));
//       setFormData(prev => ({ ...prev, status }));
//     }
//   } catch (err) {
//     console.error("Error updating booth status:", err.response?.data || err.message);
//   }
// };


//   const openModal = (booth) => {
//     setSelectedBooth(booth);
//     setFormData({
//       ...formData,
//       eventName: booth.event?.title || "",
//       eventType: booth.event?.eventType || "exhibition",
//       description: booth.event?.description || "",
//       expectedAudience: booth.event?.expectedAudience || "",
//       preferredDate: booth.event?.preferredDate || "",
//       alternateDate: booth.event?.alternateDate || "",
//       startTime: booth.event?.startTime || "",
//       endTime: booth.event?.endTime || "",
//       venueAddress: booth.event?.venueAddress || "",
//       venueType: booth.event?.venueType || "",
//       budgetRange: booth.event?.budgetRange || "",
//       paymentPreference: booth.event?.paymentPreference || "",
//       boothId: booth._id,
//       boothNumber: booth.boothNumber,
//       boothSizeSelected: booth.size,
//       status: "pending",
//       organizerName: localStorage.getItem("name") || "",
//       email: localStorage.getItem("email") || "",
//     });
//   };

//   const closeModal = () => setSelectedBooth(null);

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await axios.post("http://localhost:3000/api/bookings", formData, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       alert("Booking created successfully!");
//       closeModal();
//       fetchBooths();
//     } catch (err) {
//       console.error("Create Booking Error:", err);
//       alert("Error creating booking: " + (err.response?.data?.message || err.message));
//     }
//   };

//   const formatDate = (dateStr) =>
//     new Date(dateStr).toLocaleString(undefined, {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//       hour: "2-digit",
//       minute: "2-digit",
//     });

//   return (
//     <div style={{ display: "flex", height: "100vh", fontFamily: "system-ui, sans-serif" }}>
//       <Sidebar />
//       <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
//         <Navbar />
//         <div style={{ flex: 1, padding: "24px", backgroundColor: "#fdf6ff", overflowY: "auto" }}>
//           <h1 style={{ color: "#1f2937", marginBottom: "24px", fontWeight: 600 }}>Booths</h1>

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
//                 <th style={thStyle}>Booth Number</th>
//                 <th style={thStyle}>Request Date</th>
//                 <th style={thStyle}>Size</th>
//                 <th style={thStyle}>Status</th>
//                 <th style={thStyle}>Event</th>
//                 <th style={thStyle}>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {booths.length > 0 ? (
//                 booths.map((b) => (
//                   <tr key={b._id} style={{ borderBottom: "1px solid #e5e7eb" }}>
//                     <td style={tdStyle}>{b.boothNumber}</td>
//                     <td style={tdStyle}>{formatDate(b.createdAt)}</td>
//                     <td style={tdStyle}>{b.size}</td>
//                     <td style={tdStyle}>
//                       {b.status === "pending" && <span style={{ color: "#f59e0b" }}>Pending ⏳</span>}
//                       {b.status === "approved" && <span style={{ color: "#10b981" }}>Approved ✅</span>}
//                       {b.status === "rejected" && <span style={{ color: "#ef4444" }}>Rejected ❌</span>}
//                     </td>
//                     <td style={tdStyle}>{b.event?.title || "-"}</td>
//                     <td style={tdStyle}>
//                       <button onClick={() => openModal(b)} style={bookBtn}>
//                         Book Now
//                       </button>
//                       {userRole === "admin" && b.status === "pending" && (
//                         <>
//                           <button onClick={() => updateStatus(b._id, "approved")} style={approveBtn}>
//                             Approve
//                           </button>
//                           <button onClick={() => updateStatus(b._id, "rejected")} style={rejectBtn}>
//                             Reject
//                           </button>
//                         </>
//                       )}
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="6" style={{ padding: "12px", textAlign: "center", color: "#9ca3af" }}>
//                     No booths found
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>

//           {/* Modal */}
//           {selectedBooth && (
//             <div style={overlayStyle}>
//               <div style={modalContentStyle}>
//                 <h2 style={{ marginBottom: "16px", color: "#1f2937" }}>Book Booth: {selectedBooth.boothNumber}</h2>
//                 <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
//                   <input
//                     name="organizerName"
//                     placeholder="Organizer Name"
//                     value={formData.organizerName}
//                     onChange={handleChange}
//                     required
//                     style={inputStyle}
//                   />
//                   <input
//                     name="email"
//                     type="email"
//                     placeholder="Email"
//                     value={formData.email}
//                     onChange={handleChange}
//                     required
//                     style={inputStyle}
//                   />
//                   <input
//                     name="eventName"
//                     placeholder="Event Name"
//                     value={formData.eventName}
//                     onChange={handleChange}
//                     required
//                     style={inputStyle}
//                   />
//                   <input
//                     name="description"
//                     placeholder="Description"
//                     value={formData.description}
//                     onChange={handleChange}
//                     style={inputStyle}
//                   />
//                   <input
//                     name="expectedAudience"
//                     placeholder="Expected Audience"
//                     value={formData.expectedAudience}
//                     onChange={handleChange}
//                     style={inputStyle}
//                   />
//                   <label style={{ color: "#4b5563" }}>Event Type</label>
//                   <select name="eventType" value={formData.eventType} onChange={handleChange} required style={inputStyle}>
//                     <option value="">Select Type</option>
//                     <option value="exhibition">Exhibition</option>
//                     <option value="workshop">Workshop</option>
//                     <option value="seminar">Seminar</option>
//                   </select>
//                   <input type="date" name="preferredDate" value={formData.preferredDate} onChange={handleChange} required style={inputStyle} />
//                   <input type="date" name="alternateDate" value={formData.alternateDate} onChange={handleChange} style={inputStyle} />
//                   <input type="time" name="startTime" value={formData.startTime} onChange={handleChange} style={inputStyle} />
//                   <input type="time" name="endTime" value={formData.endTime} onChange={handleChange} style={inputStyle} />
//                   <label style={{ color: "#4b5563" }}>Booth Size</label>
//                   <select name="boothSize" value={formData.boothSize} onChange={handleChange} required style={inputStyle}>
//                     <option value="">Select Booth Size</option>
//                     <option value="3x3">3x3</option>
//                     <option value="4x4">4x4</option>
//                     <option value="6x6">6x6</option>
//                   </select>
//                   <input name="chairs" placeholder="Chairs" type="number" value={formData.chairs} onChange={handleChange} style={inputStyle} />
//                   <input name="tables" placeholder="Tables" type="number" value={formData.tables} onChange={handleChange} style={inputStyle} />
//                   <input name="boothCount" placeholder="Booth Count" type="number" value={formData.boothCount} onChange={handleChange} style={inputStyle} />

//                   <label style={{ color: "#4b5563" }}>Budget Range</label>
//                   <select name="budgetRange" value={formData.budgetRange} onChange={handleChange} required style={inputStyle}>
//                     <option value="">Select Budget</option>
//                     <option value="standard">Standard</option>
//                     <option value="premium">Premium</option>
//                     <option value="luxury">Luxury</option>
//                   </select>

//                   <label style={{ color: "#4b5563" }}>Payment Preference</label>
//                   <select name="paymentPreference" value={formData.paymentPreference} onChange={handleChange} required style={inputStyle}>
//                     <option value="">Select Payment Method</option>
//                     <option value="online">Online</option>
//                     <option value="On-Site">On-Site</option>
//                   </select>

//                   <label style={{ color: "#4b5563" }}>Venue Type</label>
//                   <select name="venueType" value={formData.venueType} onChange={handleChange} required style={inputStyle}>
//                     <option value="">Select Venue Type</option>
//                     <option value="indoor">Indoor</option>
//                     <option value="outdoor">Outdoor</option>
//                     <option value="hall">Hall</option>
//                   </select>

//                   <input name="venueAddress" placeholder="Venue Address" value={formData.venueAddress} onChange={handleChange} style={inputStyle} />

//                   <div style={{ display: "flex", gap: "10px" }}>
//                     <button type="submit" style={submitBtnStyle}>Submit Booking</button>
//                     <button type="button" onClick={closeModal} style={cancelBtnStyle}>Cancel</button>
//                   </div>
//                 </form>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// // Styles
// const thStyle = { padding: "12px", textAlign: "left" };
// const tdStyle = { padding: "12px" };
// const overlayStyle = { position: "fixed", top: 0, left: 0, width: "100%", height: "100%", backgroundColor: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000 };
// const modalContentStyle = { backgroundColor: "#fff", padding: "24px", borderRadius: "12px", width: "400px", boxShadow: "0 4px 12px rgba(107,33,168,0.1)" };
// const inputStyle = { padding: "8px 12px", borderRadius: "6px", border: "1px solid #d1d5db", fontSize: "14px" };
// const submitBtnStyle = { padding: "8px 16px", backgroundColor: "#c4b5fd", color: "#1f2937", border: "none", borderRadius: "6px", cursor: "pointer", flex: 1 };
// const cancelBtnStyle = { padding: "8px 16px", backgroundColor: "#ef4444", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer", flex: 1 };
// const approveBtn = { padding: "6px 12px", marginRight: "6px", backgroundColor: "#10b981", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer" };
// const rejectBtn = { padding: "6px 12px", backgroundColor: "#ef4444", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer" };
// const bookBtn = { padding: "6px 12px", backgroundColor: "#c4b5fd", color: "#1f2937", border: "none", borderRadius: "6px", cursor: "pointer" };












import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../component/Navbar";
import Sidebar from "../component/Sidebar";

export default function Booths() {
  const [booths, setBooths] = useState([]);
  const [selectedBooth, setSelectedBooth] = useState(null);

  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role");

  const [formData, setFormData] = useState({
    eventName: "",
    eventType: "",
    description: "",
    expectedAudience: "",
    preferredDate: "",
    alternateDate: "",
    startTime: "",
    endTime: "",
    venueType: "",
    venueAddress: "",
    boothCount: "",
    boothSize: "",
    tables: "",
    chairs: "",
    budgetRange: "",
    paymentPreference: "",
    organizerName: localStorage.getItem("name") || "",
    email: localStorage.getItem("email") || "",
    phone: "",
    boothId: "",
    boothNumber: "",
    boothSizeSelected: "",
    status: "pending",
  });

  useEffect(() => {
    fetchBooths();
  }, []);

  const fetchBooths = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/booths", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setBooths(res.data);
    } catch (err) {
      console.error("Error fetching booths:", err.response?.data || err.message);
    }
  };

  const updateStatus = async (boothId, status) => {
    try {
      await axios.put(
        `http://localhost:3000/api/booths/${boothId}`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setBooths((prev) =>
        prev.map((b) => (b._id === boothId ? { ...b, status } : b))
      );
    } catch (err) {
      console.error("Error updating booth status:", err.response?.data || err.message);
    }
  };

  const openModal = (booth) => {
    setSelectedBooth(booth);
    setFormData({
      eventName: booth.event?.title || "",
      eventType: booth.event?.eventType || "exhibition",
      description: booth.event?.description || "",
      expectedAudience: booth.event?.expectedAudience || "",
      preferredDate: booth.event?.preferredDate || "",
      alternateDate: booth.event?.alternateDate || "",
      startTime: booth.event?.startTime || "",
      endTime: booth.event?.endTime || "",
      venueAddress: booth.event?.venueAddress || "",
      venueType: booth.event?.venueType || "",
      budgetRange: booth.event?.budgetRange || "",
      paymentPreference: booth.event?.paymentPreference || "",
      boothId: booth._id,
      boothNumber: booth.boothNumber,
      boothSizeSelected: booth.size,
      organizerName: localStorage.getItem("name") || "",
      email: localStorage.getItem("email") || "",
      boothSize: "",
      boothCount: "",
      tables: "",
      chairs: "",
      status: "pending",
    });
  };

  const closeModal = () => setSelectedBooth(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };

  // 🔥 BOOKING + BOOTH STATUS UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // 1️⃣ Create the booking
      await axios.post("http://localhost:3000/api/bookings", formData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      // 2️⃣ Mark booth as booked
      await axios.put(
        `http://localhost:3000/api/booths/${formData.boothId}`,
        { status: "booked" },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // 3️⃣ Update UI instantly
      setBooths((prev) =>
        prev.map((b) =>
          b._id === formData.boothId ? { ...b, status: "booked" } : b
        )
      );

      alert("Booking created successfully!");
      closeModal();
    } catch (err) {
      console.error("Create Booking Error:", err);
      alert("Error creating booking: " + (err.response?.data?.message || err.message));
    }
  };

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleString(undefined, {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "system-ui, sans-serif" }}>
      <Sidebar />
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <Navbar />

        <div style={{ flex: 1, padding: "24px", backgroundColor: "#fdf6ff", overflowY: "auto" }}>
          <h1 style={{ marginBottom: "24px", fontWeight: 600 }}>Booths</h1>

          <table style={{ width: "100%", borderCollapse: "collapse", background: "#fff", borderRadius: "8px" }}>
            <thead style={{ backgroundColor: "#c4b5fd", color: "#1f2937" }}>
              <tr>
                <th style={thStyle}>Booth Number</th>
                <th style={thStyle}>Request Date</th>
                <th style={thStyle}>Size</th>
                <th style={thStyle}>Status</th>
                <th style={thStyle}>Event</th>
                <th style={thStyle}>Actions</th>
              </tr>
            </thead>

            <tbody>
              {booths.length > 0 ? (
                booths.map((b) => (
                  <tr key={b._id} style={{ borderBottom: "1px solid #e5e7eb" }}>
                    <td style={tdStyle}>{b.boothNumber}</td>
                    <td style={tdStyle}>{formatDate(b.createdAt)}</td>
                    <td style={tdStyle}>{b.size}</td>

                    <td style={tdStyle}>
                      {b.status === "pending" && <span style={{ color: "#f59e0b" }}>Pending ⏳</span>}
                      {b.status === "approved" && <span style={{ color: "#10b981" }}>Approved ✅</span>}
                      {b.status === "rejected" && <span style={{ color: "#ef4444" }}>Rejected ❌</span>}
                      {b.status === "booked" && <span style={{ color: "#3b82f6" }}>Booked 📌</span>}
                    </td>

                    <td style={tdStyle}>{b.event?.title || "-"}</td>

                    <td style={tdStyle}>
                      {b.status === "pending" && (
                        <button onClick={() => openModal(b)} style={bookBtn}>Book Now</button>
                      )}

                      {userRole === "admin" && b.status === "pending" && (
                        <>
                          <button onClick={() => updateStatus(b._id, "approved")} style={approveBtn}>Approve</button>
                          <button onClick={() => updateStatus(b._id, "rejected")} style={rejectBtn}>Reject</button>
                        </>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" style={{ padding: "12px", textAlign: "center" }}>
                    No booths found
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          {/* MODAL */}
          {selectedBooth && (
            <div style={overlayStyle}>
              <div style={modalContentStyle}>
                <h2 style={{ marginBottom: "16px" }}>Book Booth: {selectedBooth.boothNumber}</h2>

                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  <input name="organizerName" value={formData.organizerName} onChange={handleChange} style={inputStyle} placeholder="Organizer Name" required />
                  <input name="email" value={formData.email} onChange={handleChange} style={inputStyle} type="email" placeholder="Email" required />
                  <input name="eventName" value={formData.eventName} onChange={handleChange} style={inputStyle} placeholder="Event Name" required />
                  <input name="description" value={formData.description} onChange={handleChange} style={inputStyle} placeholder="Description" />
                  <input name="expectedAudience" value={formData.expectedAudience} onChange={handleChange} style={inputStyle} placeholder="Expected Audience" />

                  <label>Event Type</label>
                  <select name="eventType" value={formData.eventType} onChange={handleChange} style={inputStyle} required>
                    <option value="exhibition">Exhibition</option>
                    <option value="workshop">Workshop</option>
                    <option value="seminar">Seminar</option>
                  </select>

                  <input type="date" name="preferredDate" value={formData.preferredDate} onChange={handleChange} style={inputStyle} required />
                  <input type="date" name="alternateDate" value={formData.alternateDate} onChange={handleChange} style={inputStyle} />
                  <input type="time" name="startTime" value={formData.startTime} onChange={handleChange} style={inputStyle} />
                  <input type="time" name="endTime" value={formData.endTime} onChange={handleChange} style={inputStyle} />

                  <label>Booth Size</label>
                  <select name="boothSize" value={formData.boothSize} onChange={handleChange} style={inputStyle} required>
                    <option value="3x3">3x3</option>
                    <option value="4x4">4x4</option>
                    <option value="6x6">6x6</option>
                  </select>

                  <input name="chairs" value={formData.chairs} onChange={handleChange} style={inputStyle} placeholder="Chairs" type="number" />
                  <input name="tables" value={formData.tables} onChange={handleChange} style={inputStyle} placeholder="Tables" type="number" />
                  <input name="boothCount" value={formData.boothCount} onChange={handleChange} style={inputStyle} placeholder="Booth Count" type="number" />

                  <label>Budget Range</label>
                  <select name="budgetRange" value={formData.budgetRange} onChange={handleChange} style={inputStyle} required>
                    <option value="standard">Standard</option>
                    <option value="premium">Premium</option>
                    <option value="luxury">Luxury</option>
                  </select>

                  <label>Payment Preference</label>
                  <select name="paymentPreference" value={formData.paymentPreference} onChange={handleChange} style={inputStyle} required>
                    <option value="online">Online</option>
                    <option value="On-Site">On-Site</option>
                  </select>

                  <label>Venue Type</label>
                  <select name="venueType" value={formData.venueType} onChange={handleChange} style={inputStyle} required>
                    <option value="indoor">Indoor</option>
                    <option value="outdoor">Outdoor</option>
                    <option value="hall">Hall</option>
                  </select>

                  <input name="venueAddress" value={formData.venueAddress} onChange={handleChange} style={inputStyle} placeholder="Venue Address" />

                  <div style={{ display: "flex", gap: "10px" }}>
                    <button type="submit" style={submitBtnStyle}>Submit</button>
                    <button type="button" onClick={closeModal} style={cancelBtnStyle}>Cancel</button>
                  </div>
                </form>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

// Styles
const thStyle = { padding: "12px", textAlign: "left" };
const tdStyle = { padding: "12px" };
const overlayStyle = { position: "fixed", top: 0, left: 0, width: "100%", height: "100%", background: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center" };
const modalContentStyle = { background: "#fff", padding: "24px", borderRadius: "12px", width: "400px" };
const inputStyle = { padding: "8px", borderRadius: "6px", border: "1px solid #ccc" };
const submitBtnStyle = { padding: "10px", background: "#c4b5fd", border: "none", borderRadius: "6px", flex: 1 };
const cancelBtnStyle = { padding: "10px", background: "#ef4444", color: "#fff", border: "none", borderRadius: "6px", flex: 1 };
const bookBtn = { padding: "6px 12px", backgroundColor: "#c4b5fd", borderRadius: "6px", border: "none", cursor: "pointer" };
const approveBtn = { padding: "6px 12px", backgroundColor: "#10b981", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer" };
const rejectBtn = { padding: "6px 12px", backgroundColor: "#ef4444", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer" };
