// import React, { useState } from "react";
// import axios from "axios";

// export default function BookingFormModal({ booth, onClose, refreshBooths }) {
//   const token = localStorage.getItem("token");

//   const [formData, setFormData] = useState({
//     eventName: booth.event?.title || "",
//     eventType: booth.event?.eventType || "exhibition",
//     description: booth.event?.description || "",
//     expectedAudience: booth.event?.expectedAudience || "",
//     preferredDate: booth.event?.preferredDate || "",
//     alternateDate: booth.event?.alternateDate || "",
//     startTime: booth.event?.startTime || "",
//     endTime: booth.event?.endTime || "",
//     venueType: booth.event?.venueType || "indoor",
//     venueAddress: booth.event?.venueAddress || "",
//     boothId: booth._id,
//     boothNumber: booth.boothNumber,
//     boothSizeSelected: booth.size,
//     status: "pending",
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await axios.post("http://localhost:3000/api/bookings", formData, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       alert("Booking request submitted!");
//       onClose();
//       refreshBooths();
//     } catch (err) {
//       console.error(err.response?.data || err.message);
//       alert("Error submitting booking");
//     }
//   };

//   return (
//     <div style={overlayStyle}>
//       <div style={modalStyle}>
//         <h2 style={{ marginBottom: "16px" }}>Book Booth: {booth.boothNumber}</h2>
//         <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
//           <input name="eventName" placeholder="Event Name" value={formData.eventName} onChange={handleChange} required />
//           <input name="description" placeholder="Description" value={formData.description} onChange={handleChange} />
//           <input name="expectedAudience" placeholder="Expected Audience" value={formData.expectedAudience} onChange={handleChange} />
//           <input type="date" name="preferredDate" placeholder="Preferred Date" value={formData.preferredDate} onChange={handleChange} required />
//           <input type="date" name="alternateDate" placeholder="Alternate Date" value={formData.alternateDate} onChange={handleChange} />
//           <input type="time" name="startTime" placeholder="Start Time" value={formData.startTime} onChange={handleChange} />
//           <input type="time" name="endTime" placeholder="End Time" value={formData.endTime} onChange={handleChange} />
//           <input name="venueAddress" placeholder="Venue Address" value={formData.venueAddress} onChange={handleChange} />
//           <button type="submit" style={{ padding: "8px 16px", backgroundColor: "#4f46e5", color: "#fff", border: "none", borderRadius: "4px" }}>Submit</button>
//           <button type="button" onClick={onClose} style={{ padding: "8px 16px", backgroundColor: "#ef4444", color: "#fff", border: "none", borderRadius: "4px" }}>Cancel</button>
//         </form>
//       </div>
//     </div>
//   );
// }

// const overlayStyle = {
//   position: "fixed", top: 0, left: 0, width: "100%", height: "100%",
//   backgroundColor: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000
// };

// const modalStyle = {
//   backgroundColor: "#fff", padding: "20px", borderRadius: "8px", minWidth: "400px"
// };










import React, { useState } from "react";
import axios from "axios";

export default function BookingFormModal({ booth, onClose, refreshBooths }) {
  const token = localStorage.getItem("token");

  // Initial form state with required fields included
  const [formData, setFormData] = useState({
    eventName: booth.event?.title || "",
    eventType: booth.event?.eventType || "exhibition",
    description: booth.event?.description || "",
    expectedAudience: booth.event?.expectedAudience || "",
    preferredDate: booth.event?.preferredDate || "",
    alternateDate: booth.event?.alternateDate || "",
    startTime: booth.event?.startTime || "",
    endTime: booth.event?.endTime || "",
    venueType: booth.event?.venueType || "indoor",
    venueAddress: booth.event?.venueAddress || "",
    boothId: booth._id,
    boothNumber: booth.boothNumber,
    boothSizeSelected: booth.size,
    status: "pending",

    // 🔥 REQUIRED FIELDS
    organizerName: localStorage.getItem("name") || "",
    email: localStorage.getItem("email") || "",
    phone: "",
    additionalRequests: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:3000/api/bookings", formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Booking request submitted!");
      onClose();
      refreshBooths(); // refresh booths table after booking
    } catch (err) {
      console.error("Create Booking Error:", err.response?.data || err.message);
      alert("Error submitting booking: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <h2 style={{ marginBottom: "16px" }}>Book Booth: {booth.boothNumber}</h2>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <input
            name="organizerName"
            placeholder="Organizer Name"
            value={formData.organizerName}
            onChange={handleChange}
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            name="eventName"
            placeholder="Event Name"
            value={formData.eventName}
            onChange={handleChange}
            required
          />
          <input
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
          />
          <input
            name="expectedAudience"
            placeholder="Expected Audience"
            value={formData.expectedAudience}
            onChange={handleChange}
          />
          <input
            type="date"
            name="preferredDate"
            placeholder="Preferred Date"
            value={formData.preferredDate}
            onChange={handleChange}
            required
          />
          <input
            type="date"
            name="alternateDate"
            placeholder="Alternate Date"
            value={formData.alternateDate}
            onChange={handleChange}
          />
          <input
            type="time"
            name="startTime"
            placeholder="Start Time"
            value={formData.startTime}
            onChange={handleChange}
          />
          <input
            type="time"
            name="endTime"
            placeholder="End Time"
            value={formData.endTime}
            onChange={handleChange}
          />
          <input
            name="venueAddress"
            placeholder="Venue Address"
            value={formData.venueAddress}
            onChange={handleChange}
          />
          <input
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
          />
          <input
            name="additionalRequests"
            placeholder="Additional Requests"
            value={formData.additionalRequests}
            onChange={handleChange}
          />

          <button
            type="submit"
            style={submitBtnStyle}
          >
            Submit Booking
          </button>
          <button
            type="button"
            onClick={onClose}
            style={cancelBtnStyle}
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
}

const overlayStyle = {
  position: "fixed",
  top: 0, left: 0, width: "100%", height: "100%",
  backgroundColor: "rgba(0,0,0,0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 1000,
};

const modalStyle = {
  backgroundColor: "#fff",
  padding: "20px",
  borderRadius: "8px",
  minWidth: "400px",
};

const submitBtnStyle = {
  padding: "8px 16px",
  backgroundColor: "#4f46e5",
  color: "#fff",
  border: "none",
  borderRadius: "4px",
  cursor: "pointer",
};

const cancelBtnStyle = {
  padding: "8px 16px",
  backgroundColor: "#ef4444",
  color: "#fff",
  border: "none",
  borderRadius: "4px",
  cursor: "pointer",
};
