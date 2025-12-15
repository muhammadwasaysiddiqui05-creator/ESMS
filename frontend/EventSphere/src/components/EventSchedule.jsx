import { useEffect, useState } from "react";
import Footer from "./Footer";
import Navbar from "./Navbar";

export default function EventSchedule() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);

 useEffect(() => {
  const fetchSessions = async () => {
    try {
      const res = await fetch("http://localhost:3000/events/status/eventschedule");
      const data = await res.json();

      // Check console to see what is returned
      console.log("Fetched data:", data);

      // Safe: try both possibilities
      setSessions(data.events || data.sessions || data || []);
    } catch (error) {
      console.error("Error fetching sessions:", error);
    } finally {
      setLoading(false);
    }
  };

  fetchSessions();
}, []);


 

  return (
    <>
      <Navbar />
      <div
        style={{
          padding: "2rem",
          backgroundColor: "#F5F5F5",
          minHeight: "100vh",
        }}
      >
        {/* Hero Section */}
        <div
          style={{
            backgroundImage:
              "linear-gradient(to bottom right, rgba(10,10,40,0.75), rgba(30,20,60,0.85)), url('/mnt/data/ee.PNG')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            padding: "120px 20px",
            textAlign: "center",
            color: "white",
          }}
        >
          <h1 style={{ fontSize: "3rem", fontWeight: "800" }}>
            Event <span style={{ color: "#F8B324" }}>Schedule</span>
          </h1>
          <p style={{ fontSize: "1.1rem", marginTop: "10px", opacity: 0.9 }}>
            Check out all sessions, workshops, and talks happening during the
            event.
          </p>
        </div>

        <h2
          style={{
            color: "#4A2E80",
            marginBottom: "2rem",
            textAlign: "center",
          }}
        >
          🗓️ Event Schedule
        </h2>

        {loading ? (
          <p style={{ textAlign: "center", fontSize: "1.2rem", color: "#777" }}>
            Loading sessions...
          </p>
        ) : sessions.length === 0 ? (
          <p style={{ textAlign: "center", fontSize: "1.2rem", color: "#777" }}>
            No sessions available at the moment.
          </p>
        ) : (
          <div
            style={{
              display: "flex",
              gap: "1.5rem",
              flexWrap: "wrap",
              justifyContent: "center",
            }}
          >
            {sessions.map((session) => (
              <div
                key={session._id}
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
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "scale(1.03)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "scale(1)")
                }
              >
                <h3 style={{ color: "#1D1A3A", marginBottom: "0.5rem" }}>
                  {session.title}
                </h3>

                <p style={{ color: "#4A2E80", fontWeight: "500", marginBottom: "0.25rem" }}>
                  {new Date(session.startTime).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}{" "}
                  -{" "}
                  {new Date(session.endTime).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>

                <p style={{ color: "#1D1A3A", marginBottom: "0.5rem" }}>
                  {session.location}
                </p>

                <p style={{ color: "#333333", flexGrow: 1 }}>{session.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}
