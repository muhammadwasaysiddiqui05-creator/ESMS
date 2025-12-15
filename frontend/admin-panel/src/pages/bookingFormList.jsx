import React, { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";

const AdminBookings = () => {
  const [bookings, setBookings] = useState([]);
  const token = localStorage.getItem("token");

  // Fetch all bookings (including new exhibitor requests)
  const fetchBookings = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/bookings", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setBookings(res.data.bookings || res.data); // adjust if API returns { bookings: [] }
    } catch (err) {
      console.error("Error fetching bookings:", err.response?.data || err.message);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  // Update booking & booth status
  const updateStatus = async (bookingId, boothId, status) => {
    try {
      // 1️⃣ Update booking status
      await axios.put(
        `http://localhost:3000/api/bookings/update/${bookingId}`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // 2️⃣ Update booth status if boothId exists
      if (boothId) {
        await axios.put(
          `http://localhost:3000/api/booths/status/${boothId}`,
          { status: status === "approved" ? "booked" : status },
          { headers: { Authorization: `Bearer ${token}` } }
        );
      }

      // 3️⃣ Optimistic UI update
      setBookings((prev) =>
        prev.map((b) =>
          b._id === bookingId ? { ...b, status } : b
        )
      );

      alert("Status updated successfully!");
    } catch (err) {
      console.error("Error updating status:", err.response?.data || err.message);
      alert("Failed to update status");
    }
  };

  const formatDate = (dateStr) => {
    const options = { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" };
    return new Date(dateStr).toLocaleString(undefined, options);
  };

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "system-ui, sans-serif", background: "linear-gradient(to bottom, #c2e9fb, #a1c4fd)" }}>
      <Sidebar />
      <div style={{ flex: 1, padding: "24px", overflowY: "auto", marginLeft: "250px" }}>
        <h1 style={{ color: "#1f2937", marginBottom: "24px", fontWeight: "700" }}>All Bookings</h1>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {bookings.length > 0 ? bookings.map((b) => (
            <div key={b._id} style={{
              backgroundColor: "#fff",
              borderRadius: "12px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              padding: "20px",
              transition: "transform 0.3s",
            }}
              onMouseEnter={e => e.currentTarget.style.transform = "translateY(-4px)"}
              onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
            >
              <h2 style={{ marginBottom: "12px", color: "#4f46e5" }}>{b.eventName}</h2>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <Field label="Organizer" value={b.organizerName} />
                <Field label="Email" value={b.email} />
                <Field label="Description" value={b.description} />
                <Field label="Audience" value={b.expectedAudience} />
                <Field label="Dates" value={`${formatDate(b.preferredDate)} ${b.alternateDate ? `(Alt: ${formatDate(b.alternateDate)})` : ""}`} />
                <Field label="Time" value={`${b.startTime} - ${b.endTime}`} />
                <Field label="Venue Type" value={b.venueType} />
                <Field label="Venue Address" value={b.venueAddress} />
                <Field label="Booth" value={b.boothNumber || b.boothName || "-"} />
                <Field label="Tables" value={b.tables} />
                <Field label="Chairs" value={b.chairs} />
                <Field label="Budget" value={b.budgetRange} />
                <Field label="Payment" value={b.paymentPreference} />
                <Field label="Status" value={
                  b.status === "pending" ? "Pending ⏳" :
                  b.status === "approved" ? "Approved ✅" :
                  "Rejected ❌"
                } color={
                  b.status === "pending" ? "#f59e0b" :
                  b.status === "approved" ? "#10b981" : "#ef4444"
                } />
              </div>

              {b.status === "pending" && (
                <div style={{ marginTop: "16px" }}>
                  <button onClick={() => updateStatus(b._id, b.boothId, "approved")} style={approveBtn}>Approve</button>
                  <button onClick={() => updateStatus(b._id, b.boothId, "rejected")} style={rejectBtn}>Reject</button>
                </div>
              )}
            </div>
          )) : (
            <p style={{ textAlign: "center", color: "#1f2937" }}>No bookings found</p>
          )}
        </div>
      </div>
    </div>
  );
};

// Small reusable field component
const Field = ({ label, value, color }) => (
  <div style={{ flex: "1 1 200px", minWidth: "180px" }}>
    <p style={{ fontWeight: "600", marginBottom: "4px" }}>{label}</p>
    <p style={{ color: color || "#374151" }}>{value}</p>
  </div>
);

// Buttons
const approveBtn = {
  padding: "6px 16px",
  marginRight: "8px",
  backgroundColor: "#10b981",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  transition: "all 0.3s ease",
};
const rejectBtn = {
  padding: "6px 16px",
  backgroundColor: "#ef4444",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  transition: "all 0.3s ease",
};

export default AdminBookings;
