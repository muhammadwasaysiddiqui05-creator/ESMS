// import React from "react";
// import Footer from "./Footer";

// const trendingEvents = [
//   {
//     title: "Summer Beats Festival",
//     subtitle: "City Arena • Dec 6 • 7:30 PM",
//     image: ",
//   },
//   {
//     title: "TechConf 2025",
//     subtitle: "Expo Center • Jan 12 • 9:00 AM",
//     image: "",
//   },
//   {
//     title: "Stand-Up Comedy Night",
//     subtitle: "LaughHouse • Dec 20 • 8:00 PM",
//     image: "",
//   },
//   
// ];

// const TrendingEvents = () => {
//   return (
  
//     <div id="trending" className="py-5">
//       <h2
//         className="text-center fw-bold"
//         style={{
//           fontFamily: "Playfair Display, serif",
//           fontSize: "2.6rem",
//           color: "#4A2E80", // same purple
//         }}
//       >
//         Trending Events
//       </h2>

//       <p className="text-center mt-2" style={{ color: "#6f6f6f" }}>
//         Discover the most popular events happening around you.
//       </p>

//       {/* SAME GRID LIKE EVENT CATEGORIES */}
//       <div
//         className="d-flex justify-content-center flex-wrap gap-4 mt-4"
//         style={{ maxWidth: "1100px", margin: "0 auto" }}
//       >
//         {trendingEvents.map((event, index) => (
//           <div
//             key={index}
//             style={{
//               width: "340px",
//               height: "180px",
//               borderRadius: "18px",
//               backgroundImage: `linear-gradient(
//                 rgba(74, 46, 128, 0.55), 
//                 rgba(29, 26, 58, 0.55)
//               ), url(${event.image})`,
//               backgroundSize: "cover",
//               backgroundPosition: "center",
//               cursor: "pointer",
//               display: "flex",
//               flexDirection: "column",
//               justifyContent: "flex-end",
//               padding: "18px",
//               color: "#fff",
//               transition: "transform 0.3s ease",
//             }}
//             onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
//             onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
//           >
//             <h4
//               style={{
//                 fontSize: "1.3rem",
//                 marginBottom: "4px",
//                 fontWeight: "700",
//               }}
//             >
//               {event.title}
//             </h4>
//             <p style={{ margin: 0, opacity: 0.9 }}>{event.subtitle}</p>
//           </div>
//         ))}
//       </div>
//     </div>
    
//   );
// };

// export default TrendingEvents;







// import React, { useEffect, useState } from "react";

// const TrendingEvents = () => {
//   const [trendingEvents, setTrendingEvents] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     // API call to fetch trending events
//     const fetchEvents = async () => {
//       try {
//         const res = await fetch("http://localhost:3000/api/trending-events");
//         const data = await res.json();
//         setTrendingEvents(data);
//         setLoading(false);
//       } catch (error) {
//         console.error("Error fetching trending events:", error);
//         setLoading(false);
//       }
//     };

//     fetchEvents();
//   }, []);

//   if (loading) {
//     return (
//       <div className="text-center py-5">
//         <p style={{ fontSize: "1.5rem", color: "#4A2E80" }}>Loading trending events...</p>
//       </div>
//     );
//   }

//   return (
//     <div id="trending" className="py-5">
//       <h2
//         className="text-center fw-bold"
//         style={{
//           fontFamily: "Playfair Display, serif",
//           fontSize: "2.6rem",
//           color: "#4A2E80",
//         }}
//       >
//         Trending Events
//       </h2>

//       <p className="text-center mt-2" style={{ color: "#6f6f6f" }}>
//         Discover the most popular events happening around you.
//       </p>

//       <div
//         className="d-flex justify-content-center flex-wrap gap-4 mt-4"
//         style={{ maxWidth: "1100px", margin: "0 auto" }}
//       >
//         {trendingEvents.length === 0 ? (
//           <p style={{ color: "#4A2E80" }}>No trending events available.</p>
//         ) : (
//           trendingEvents.map((event, index) => (
//             <div
//               key={index}
//               style={{
//                 width: "340px",
//                 height: "180px",
//                 borderRadius: "18px",
//                 backgroundImage: `linear-gradient(
//                   rgba(74, 46, 128, 0.55), 
//                   rgba(29, 26, 58, 0.55)
//                 ), url(${event.image})`,
//                 backgroundSize: "cover",
//                 backgroundPosition: "center",
//                 cursor: "pointer",
//                 display: "flex",
//                 flexDirection: "column",
//                 justifyContent: "flex-end",
//                 padding: "18px",
//                 color: "#fff",
//                 transition: "transform 0.3s ease",
//               }}
//               onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
//               onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
//             >
//               <h4
//                 style={{
//                   fontSize: "1.3rem",
//                   marginBottom: "4px",
//                   fontWeight: "700",
//                 }}
//               >
//                 {event.title}
//               </h4>
//               <p style={{ margin: 0, opacity: 0.9 }}>{event.subtitle}</p>
//             </div>
//           ))
//         )}
//       </div>
//     </div>
//   );
// };

// export default TrendingEvents;







// import React, { useEffect, useState } from "react";

// const TrendingEvents = () => {
//   const [trendingEvents, setTrendingEvents] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [selectedEvent, setSelectedEvent] = useState(null); // modal state

//   useEffect(() => {
//     const fetchEvents = async () => {
//       try {
//         const res = await fetch("http://localhost:3000/api/trending-events");
//         const data = await res.json();
//         setTrendingEvents(data);
//         setLoading(false);
//       } catch (error) {
//         console.error("Error fetching trending events:", error);
//         setLoading(false);
//       }
//     };

//     fetchEvents();
//   }, []);

//   if (loading) {
//     return (
//       <div className="text-center py-5">
//         <p style={{ fontSize: "1.5rem", color: "#4A2E80" }}>Loading trending events...</p>
//       </div>
//     );
//   }

//   return (
//     <div id="trending" className="py-5">
//       <h2
//         className="text-center fw-bold"
//         style={{
//           fontFamily: "Playfair Display, serif",
//           fontSize: "2.6rem",
//           color: "#4A2E80",
//         }}
//       >
//         Trending Events
//       </h2>

//       <p className="text-center mt-2" style={{ color: "#6f6f6f" }}>
//         Discover the most popular events happening around you.
//       </p>

//       <div
//         className="d-flex justify-content-center flex-wrap gap-4 mt-4"
//         style={{ maxWidth: "1100px", margin: "0 auto" }}
//       >
//         {trendingEvents.length === 0 ? (
//           <p style={{ color: "#4A2E80" }}>No trending events available.</p>
//         ) : (
//           trendingEvents.map((event, index) => (
//             <div
//               key={index}
//               style={{
//                 width: "340px",
//                 height: "180px",
//                 borderRadius: "18px",
//                 backgroundImage: `linear-gradient(
//                   rgba(74, 46, 128, 0.55), 
//                   rgba(29, 26, 58, 0.55)
//                 ), url(${event.image})`,
//                 backgroundSize: "cover",
//                 backgroundPosition: "center",
//                 cursor: "pointer",
//                 display: "flex",
//                 flexDirection: "column",
//                 justifyContent: "flex-end",
//                 padding: "18px",
//                 color: "#fff",
//                 transition: "transform 0.3s ease",
//               }}
//               onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
//               onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
//               onClick={() => setSelectedEvent(event)} // open modal
//             >
//               <h4
//                 style={{
//                   fontSize: "1.3rem",
//                   marginBottom: "4px",
//                   fontWeight: "700",
//                 }}
//               >
//                 {event.title}
//               </h4>
//               <p style={{ margin: 0, opacity: 0.9 }}>{event.subtitle}</p>
//             </div>
//           ))
//         )}
//       </div>

//       {/* Modal */}
//       {selectedEvent && (
//         <div
//           style={{
//             position: "fixed",
//             top: 0,
//             left: 0,
//             width: "100%",
//             height: "100%",
//             backgroundColor: "rgba(0,0,0,0.6)",
//             display: "flex",
//             justifyContent: "center",
//             alignItems: "center",
//             zIndex: 9999,
//           }}
//           onClick={() => setSelectedEvent(null)} // close modal on background click
//         >
//           <div
//             style={{
//               background: "#fff",
//               borderRadius: "12px",
//               maxWidth: "600px",
//               width: "90%",
//               padding: "20px",
//               position: "relative",
//             }}
//             onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
//           >
//             <img
//               src={selectedEvent.image}
//               alt={selectedEvent.title}
//               style={{ width: "100%", borderRadius: "12px", marginBottom: "15px" }}
//             />
//             <h3 style={{ color: "#4A2E80", marginBottom: "10px" }}>{selectedEvent.title}</h3>
//             <p style={{ color: "#6f6f6f", marginBottom: "10px" }}>{selectedEvent.subtitle}</p>
//             <p>
//               Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
//               malesuada lacus ex, sit amet blandit leo lobortis eget. {/* optional details */}
//             </p>
//             <button
//               onClick={() => setSelectedEvent(null)}
//               style={{
//                 position: "absolute",
//                 top: "10px",
//                 right: "10px",
//                 border: "none",
//                 background: "transparent",
//                 fontSize: "1.5rem",
//                 cursor: "pointer",
//                 color: "#4A2E80",
//               }}
//             >
//               &times;
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default TrendingEvents;












import React, { useEffect, useState } from "react";

const TrendingEvents = () => {
  const [trendingEvents, setTrendingEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState(null);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await fetch("http://localhost:3000/api/trending-events");
        const data = await res.json();

        // ✅ FIX: ensure array
        if (Array.isArray(data?.events)) {
          setTrendingEvents(data.events);
        } else {
          setTrendingEvents([]);
        }

        setLoading(false);
      } catch (error) {
        console.error("Error fetching trending events:", error);
        setTrendingEvents([]);
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-5">
        <p style={{ fontSize: "1.5rem", color: "#4A2E80" }}>
          Loading trending events...
        </p>
      </div>
    );
  }

  return (
    <div id="trending" className="py-5">
      <h2
        className="text-center fw-bold"
        style={{
          fontFamily: "Playfair Display, serif",
          fontSize: "2.6rem",
          color: "#4A2E80",
        }}
      >
        Trending Events
      </h2>

      <p className="text-center mt-2" style={{ color: "#6f6f6f" }}>
        Discover the most popular events happening around you.
      </p>

      <div
        className="d-flex justify-content-center flex-wrap gap-4 mt-4"
        style={{ maxWidth: "1100px", margin: "0 auto" }}
      >
        {trendingEvents.length === 0 ? (
          <p style={{ color: "#4A2E80" }}>
            No trending events available.
          </p>
        ) : (
          trendingEvents.map((event, index) => (
            <div
              key={event._id || index}
              style={{
                width: "340px",
                height: "180px",
                borderRadius: "18px",
                backgroundImage: `linear-gradient(
                  rgba(74, 46, 128, 0.55),
                  rgba(29, 26, 58, 0.55)
                ), url(${event.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
                padding: "18px",
                color: "#fff",
                transition: "transform 0.3s ease",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "scale(1.04)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
              onClick={() => setSelectedEvent(event)}
            >
              <h4
                style={{
                  fontSize: "1.3rem",
                  marginBottom: "4px",
                  fontWeight: "700",
                }}
              >
                {event.title}
              </h4>
              <p style={{ margin: 0, opacity: 0.9 }}>
                {event.subtitle}
              </p>
            </div>
          ))
        )}
      </div>

      {/* ================= MODAL ================= */}
      {selectedEvent && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.6)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
          }}
          onClick={() => setSelectedEvent(null)}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: "12px",
              maxWidth: "600px",
              width: "90%",
              padding: "20px",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedEvent.image}
              alt={selectedEvent.title}
              style={{
                width: "100%",
                borderRadius: "12px",
                marginBottom: "15px",
              }}
            />

            <h3 style={{ color: "#4A2E80", marginBottom: "10px" }}>
              {selectedEvent.title}
            </h3>

            <p style={{ color: "#6f6f6f", marginBottom: "10px" }}>
              {selectedEvent.subtitle}
            </p>

            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Suspendisse malesuada lacus ex, sit amet blandit leo
              lobortis eget.
            </p>

            <button
              onClick={() => setSelectedEvent(null)}
              style={{
                marginTop: "15px",
                padding: "10px 25px",
                borderRadius: "8px",
                background: "#4A2E80",
                color: "white",
                border: "none",
                cursor: "pointer",
                fontWeight: "600",
                fontSize: "1rem",
                display: "block",
                marginLeft: "auto",
                marginRight: "auto",
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TrendingEvents;
