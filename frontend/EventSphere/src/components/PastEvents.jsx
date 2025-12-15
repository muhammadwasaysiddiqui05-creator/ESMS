import { useEffect, useState } from "react";
import Footer from "./Footer";
import Navbar from "./Navbar";

export default function PastEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch past (completed) events from API
    fetch("http://localhost:3000/events/status/pastevent")
      .then((res) => res.json())
      .then((data) => {
        setEvents(data.events || []); // ✅ Corrected here
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch past events:", err);
        setLoading(false);
      });
  }, []);

  return (
    <>
      <Navbar />
      <div style={{ padding: "2rem", backgroundColor: "#F5F5F5", minHeight: "100vh" }}>
        {/* Past Events Hero Section */}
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
            Past <span style={{ color: "#F8B324" }}>Events</span>
          </h1>
          <p style={{ fontSize: "1.1rem", marginTop: "10px", opacity: 0.9 }}>
            Take a look at all the amazing events we’ve hosted previously.
          </p>
        </div>

        <h2 style={{ color: "#4A2E80", marginBottom: "1.5rem" }}>Past Events</h2>

        {loading ? (
          <p>Loading events...</p>
        ) : events.length === 0 ? (
          <p style={{ textAlign: "center", color: "#888" }}>No past events found.</p>
        ) : (
          <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
            {events.map((event) => (
              <div
                key={event._id}
                style={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: "15px",
                  boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
                  padding: "1.5rem",
                  width: "300px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  transition: "transform 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
              >
                <h3 style={{ color: "#1D1A3A", marginBottom: "0.5rem" }}>{event.title}</h3>

                {/* Dates */}
                {event.startDate && event.endDate ? (
                  <p style={{ color: "#4A2E80", fontWeight: "500", marginBottom: "0.25rem" }}>
                    {new Date(event.startDate).toLocaleDateString()} - {new Date(event.endDate).toLocaleDateString()}
                  </p>
                ) : (
                  <p style={{ color: "#4A2E80", fontWeight: "500", marginBottom: "0.25rem" }}>
                    {new Date(event.date).toLocaleDateString()}
                  </p>
                )}

                {/* Location */}
                {event.location && <p style={{ color: "#1D1A3A", marginBottom: "0.5rem" }}>{event.location}</p>}

                {/* Theme */}
                {event.theme && (
                  <p style={{ color: "#4A2E80", fontStyle: "italic", marginBottom: "0.5rem" }}>
                    Theme: {event.theme}
                  </p>
                )}

                {/* Capacity */}
                {event.capacity && <p style={{ color: "#4A2E80", marginBottom: "0.5rem" }}>Capacity: {event.capacity}</p>}

                {/* Description */}
                <p style={{ color: "#333333", flexGrow: 1 }}>{event.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}
