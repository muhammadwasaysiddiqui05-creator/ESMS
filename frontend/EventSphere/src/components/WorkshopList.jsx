import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const WorkshopList = () => {
  const [workshops, setWorkshops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const fetchWorkshops = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:3000/api/workshops");

      const workshopArray = Array.isArray(res.data)
        ? res.data
        : Array.isArray(res.data.workshops)
        ? res.data.workshops
        : [];

      setWorkshops(workshopArray);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setError("Error fetching workshops");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkshops();
  }, []);

  const handleRegister = (workshopId) => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    } else {
      navigate(`/register/${workshopId}`);
    }
  };

  if (loading)
    return <p style={{ color: "#4A2E80", fontWeight: "600" }}>Loading workshops...</p>;
  if (error)
    return <p style={{ color: "#F84B24", fontWeight: "600" }}>{error}</p>;

  return (
    <div style={{ padding: "20px", backgroundColor: "white", minHeight: "100vh" }}>
      <div style={{ textAlign: "center", marginBottom: "30px" }}>
        <h1
          style={{
            color: "#4A2E80",
            fontSize: "2.8rem",
            fontWeight: "800",
            marginBottom: "10px",
          }}
        >
          Upcoming Workshops
        </h1>
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          justifyContent: "center",
        }}
      >
        {workshops.map((workshop) => (
          <div
            key={workshop._id}
            style={{
              border: "1px solid #DDD",
              borderRadius: "12px",
              padding: "15px",
              width: "300px",
              backgroundColor: "#FFFFFF",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              transition: "transform 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            {workshop.thumbnailImage && (
              <img
                src={workshop.thumbnailImage}
                alt={workshop.title}
                style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "8px", marginBottom: "10px" }}
              />
            )}

            <h3 style={{ color: "#4A2E80", marginBottom: "6px" }}>{workshop.title}</h3>
            <p style={{ color: "#1D1A3A", fontSize: "0.9rem", marginBottom: "6px" }}>
              Category: {workshop.category}
            </p>
            <p style={{ color: "#1D1A3A", fontSize: "0.9rem", marginBottom: "6px" }}>
              {workshop.shortDescription}
            </p>
            <p style={{ color: "#1D1A3A", fontSize: "0.9rem", marginBottom: "6px" }}>
              Speaker: {workshop.speakerName}
            </p>
            <p style={{ color: "#1D1A3A", fontSize: "0.9rem", marginBottom: "6px" }}>
              Date: {workshop.date} | Time: {workshop.startTime} - {workshop.endTime}
            </p>
            <p style={{ color: "#1D1A3A", fontSize: "0.9rem", marginBottom: "6px" }}>
              Venue: {workshop.venueName}, {workshop.city} {workshop.address && `| Address: ${workshop.address}`}
            </p>
            <p style={{ color: "#1D1A3A", fontSize: "0.9rem", marginBottom: "6px" }}>
              Type: {workshop.workshopType} | Price: ${workshop.price}
            </p>
            <p style={{ color: "#1D1A3A", fontSize: "0.9rem", marginBottom: "10px" }}>
              Available Seats: {workshop.availableSeats}
            </p>

            {/* <button
              style={{
                backgroundColor: workshop.availableSeats > 0 ? "#F8B324" : "#DDD",
                color: workshop.availableSeats > 0 ? "#FFFFFF" : "#666",
                border: "none",
                padding: "8px 12px",
                borderRadius: "8px",
                cursor: workshop.availableSeats > 0 ? "pointer" : "not-allowed",
                fontWeight: "600",
                width: "100%",
              }}
              disabled={workshop.availableSeats <= 0}
              onClick={() => handleRegister(workshop._id)}
            >
              {workshop.availableSeats > 0 ? "Register" : "Full"}
            </button> */}
          </div>
        ))}
      </div>
    </div>
  );
};

export default WorkshopList;
