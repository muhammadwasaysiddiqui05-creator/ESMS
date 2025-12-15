import { useEffect, useState } from "react";
import axios from "axios";
import Footer from "./Footer";
import Navbar from './Navbar';

export default function Speakers() {
  const [speakers, setSpeakers] = useState([]);

  useEffect(() => {
    const fetchSpeakers = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/speakers");
        setSpeakers(res.data);
      } catch (err) {
        console.error("Error fetching speakers:", err.response?.data || err.message);
      }
    };

    fetchSpeakers();
  }, []);

  return (
    <>
    <Navbar />
      <div style={{ padding: "2rem", backgroundColor: "#F5F5F5", minHeight: "100vh" }}>
        {/* Speakers Section */}
        <div
          style={{
            backgroundImage:
              "linear-gradient(to bottom right, rgba(10,10,40,0.75), rgba(30,20,60,0.85)), url('/mnt/data/ee.PNG')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            padding: "120px 20px",
            textAlign: "center",
            color: "white",
            marginBottom: "40px",
          }}
        >
          <h1 style={{ fontSize: "3rem", fontWeight: "800" }}>
            Our <span style={{ color: "#F8B324" }}>Speakers</span>
          </h1>
          <p style={{ fontSize: "1.1rem", marginTop: "10px", opacity: 0.9 }}>
            Meet the industry experts and thought leaders who’ve shared their knowledge at our events.
          </p>
        </div>

        <h2 style={{ color: "#4A2E80", marginBottom: "1.5rem" }}>🎤 Speakers</h2>

        <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
          {speakers.map((speaker) => (
            <div
              key={speaker._id}
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: "15px",
                boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
                padding: "1.5rem",
                width: "300px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                alignItems: "center",
                textAlign: "center",
                transition: "transform 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              <img
                src={speaker.photo}
                alt={speaker.name}
                style={{
                  width: "100px",
                  height: "100px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  marginBottom: "1rem",
                }}
              />
              <h3 style={{ color: "#1D1A3A", marginBottom: "0.5rem" }}>{speaker.name}</h3>
              <p style={{ color: "#4A2E80", marginBottom: "0.25rem" }}>{speaker.designation}</p>
              <p style={{ color: "#333333" }}>{speaker.company}</p>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
}
