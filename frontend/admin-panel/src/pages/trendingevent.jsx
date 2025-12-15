import React, { useEffect, useState } from "react";
import axios from "axios";

const TrendingEvent = () => {
  const [events, setEvents] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    subtitle: "",
    image: "",
    description: "",
    venue: "",
    date: "",
  });
  const [editId, setEditId] = useState(null);

  const API = "http://localhost:3000/api/trending-events";

  // FETCH EVENTS
  const fetchEvents = async () => {
    try {
      const res = await axios.get(API);
      if (res.data.success) {
        setEvents(res.data.events || []);
      } else {
        console.error("Failed to fetch events:", res.data.message);
      }
    } catch (error) {
      console.error("Fetch error:", error);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // CREATE EVENT
  const createEvent = async () => {
    try {
      const res = await axios.post(`${API}/create`, formData);
      if (res.data.success) {
        alert("Event Created!");
        setFormData({ title: "", subtitle: "", image: "", description: "", venue: "", date: "" });
        fetchEvents();
      }
    } catch (error) {
      console.error("Create error:", error);
    }
  };

  // START EDIT
  const startEdit = (event) => {
    setEditId(event._id);
    setFormData({
      title: event.title,
      subtitle: event.subtitle,
      image: event.image,
      description: event.description || "",
      venue: event.venue || "",
      date: event.date || "",
    });
  };

  // UPDATE EVENT
  const updateEvent = async () => {
    try {
      const res = await axios.put(`${API}/update/${editId}`, formData);
      if (res.data.success) {
        alert("Event Updated!");
        setEditId(null);
        setFormData({ title: "", subtitle: "", image: "", description: "", venue: "", date: "" });
        fetchEvents();
      }
    } catch (error) {
      console.error("Update error:", error);
    }
  };

  // DELETE EVENT
  const deleteEvent = async (id) => {
    try {
      const res = await axios.delete(`${API}/delete/${id}`);
      if (res.data.success) {
        alert("Event Deleted!");
        fetchEvents();
      }
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  return (
    <div style={{ padding: "30px", maxWidth: "1000px", margin: "0 auto", fontFamily: "Arial, sans-serif", background: "#fff", borderRadius: "12px", boxShadow: "0 8px 25px rgba(0,0,0,0.08)" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px", color: "#34495e", fontSize: "28px", fontWeight: "600" }}>
        Trending Events Management
      </h1>

      {/* FORM */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "15px", marginBottom: "30px" }}>
        {["title", "subtitle", "image", "description", "venue", "date"].map((field) => (
          <input
            key={field}
            type={field === "date" ? "date" : "text"}
            name={field}
            placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
            value={formData[field]}
            onChange={handleChange}
            style={{ padding: "12px", borderRadius: "10px", border: "1px solid #cbd5e0", outline: "none", boxShadow: "inset 0 1px 3px rgba(0,0,0,0.05)", fontSize: "14px", transition: "all 0.3s ease" }}
          />
        ))}

        <button
          onClick={editId ? updateEvent : createEvent}
          style={{ gridColumn: "1 / -1", padding: "14px", background: "linear-gradient(90deg, #a1c4fd, #c2e9fb)", border: "none", borderRadius: "10px", cursor: "pointer", color: "#34495e", fontWeight: "600", fontSize: "16px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", transition: "all 0.3s ease" }}
        >
          {editId ? "Update Event" : "Add Event"}
        </button>
      </div>

      {/* TABLE */}
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "separate", borderSpacing: "0 12px" }}>
          <thead>
            <tr style={{ background: "linear-gradient(90deg, #a1c4fd, #c2e9fb)", color: "#34495e", textAlign: "left" }}>
              {["Image", "Title", "Subtitle", "Description", "Venue", "Date", "Actions"].map((th) => (
                <th key={th} style={{ padding: "12px", borderRadius: "8px 8px 0 0", fontWeight: "600" }}>{th}</th>
              ))}
            </tr>
          </thead>

          <tbody>
            {events.map((event) => (
              <tr key={event._id} style={{ background: "#f9f9f9", transition: "all 0.3s ease", borderRadius: "10px" }}>
                <td style={{ padding: "12px" }}>
                  <img src={event.image || "https://via.placeholder.com/100x60"} alt={event.title} style={{ width: "100px", height: "60px", objectFit: "cover", borderRadius: "6px" }} />
                </td>
                <td style={{ padding: "12px" }}>{event.title}</td>
                <td style={{ padding: "12px" }}>{event.subtitle}</td>
                <td style={{ padding: "12px" }}>{event.description}</td>
                <td style={{ padding: "12px" }}>{event.venue}</td>
                <td style={{ padding: "12px" }}>{event.date}</td>
                <td style={{ padding: "12px", display: "flex", gap: "8px" }}>
                  <button onClick={() => startEdit(event)} style={{ flex: "1", padding: "8px 0", borderRadius: "8px", border: "none", cursor: "pointer", background: "#a1c4fd", color: "#34495e", fontWeight: "600", fontSize: "14px" }}>Edit</button>
                  <button onClick={() => deleteEvent(event._id)} style={{ flex: "1", padding: "8px 0", borderRadius: "8px", border: "none", cursor: "pointer", background: "#ff6b6b", color: "#fff", fontWeight: "600", fontSize: "14px" }}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TrendingEvent;









// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const TrendingEvent = () => {
//   const [events, setEvents] = useState([]);
//   const [formData, setFormData] = useState({
//     title: "",
//     subtitle: "",
//     image: "",
//   });
//   const [editId, setEditId] = useState(null);

//   const API = "http://localhost:3000/api/trending-events";

//   // FETCH EVENTS
//   const fetchEvents = async () => {
//     try {
//       const res = await axios.get(API);
//       if (res.data.success) {
//         setEvents(res.data.events || []);
//       } else {
//         console.error("Failed to fetch events:", res.data.message);
//       }
//     } catch (error) {
//       console.error("Fetch error:", error);
//     }
//   };

//   useEffect(() => {
//     fetchEvents();
//   }, []);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   // CREATE EVENT
//   const createEvent = async () => {
//     try {
//       const res = await axios.post(`${API}/create`, formData);
//       if (res.data.success) {
//         alert("Event Created!");
//         setFormData({ title: "", subtitle: "", image: "" });
//         fetchEvents();
//       }
//     } catch (error) {
//       console.error("Create error:", error);
//     }
//   };

//   // START EDIT
//   const startEdit = (event) => {
//     setEditId(event._id);
//     setFormData({
//       title: event.title,
//       subtitle: event.subtitle,
//       image: event.image,
//     });
//   };

//   // UPDATE EVENT
//   const updateEvent = async () => {
//     try {
//       const res = await axios.put(`${API}/update/${editId}`, formData);
//       if (res.data.success) {
//         alert("Event Updated!");
//         setEditId(null);
//         setFormData({ title: "", subtitle: "", image: "" });
//         fetchEvents();
//       }
//     } catch (error) {
//       console.error("Update error:", error);
//     }
//   };

//   // DELETE EVENT
//   const deleteEvent = async (id) => {
//     try {
//       const res = await axios.delete(`${API}/delete/${id}`);
//       if (res.data.success) {
//         alert("Event Deleted!");
//         fetchEvents();
//       }
//     } catch (error) {
//       console.error("Delete error:", error);
//     }
//   };

//   return (
//     <div style={{ padding: "30px", maxWidth: "900px", margin: "0 auto", fontFamily: "Arial, sans-serif", background: "#fff", borderRadius: "12px", boxShadow: "0 8px 25px rgba(0,0,0,0.08)" }}>
//       <h1 style={{ textAlign: "center", marginBottom: "30px", color: "#34495e", fontSize: "28px", fontWeight: "600" }}>
//         Trending Events Management
//       </h1>

//       {/* FORM */}
//       <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "15px", marginBottom: "30px" }}>
//         {["title", "subtitle", "image"].map((field) => (
//           <input
//             key={field}
//             type="text"
//             name={field}
//             placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
//             value={formData[field]}
//             onChange={handleChange}
//             style={{ padding: "12px", borderRadius: "10px", border: "1px solid #cbd5e0", outline: "none", boxShadow: "inset 0 1px 3px rgba(0,0,0,0.05)", fontSize: "14px", transition: "all 0.3s ease" }}
//           />
//         ))}

//         <button
//           onClick={editId ? updateEvent : createEvent}
//           style={{ gridColumn: "1 / -1", padding: "14px", background: "linear-gradient(90deg, #a1c4fd, #c2e9fb)", border: "none", borderRadius: "10px", cursor: "pointer", color: "#34495e", fontWeight: "600", fontSize: "16px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", transition: "all 0.3s ease" }}
//         >
//           {editId ? "Update Event" : "Add Event"}
//         </button>
//       </div>

//       {/* TABLE */}
//       <div style={{ overflowX: "auto" }}>
//         <table style={{ width: "100%", borderCollapse: "separate", borderSpacing: "0 12px" }}>
//           <thead>
//             <tr style={{ background: "linear-gradient(90deg, #a1c4fd, #c2e9fb)", color: "#34495e", textAlign: "left" }}>
//               {["Image", "Title", "Subtitle", "Actions"].map((th) => (
//                 <th key={th} style={{ padding: "12px", borderRadius: "8px 8px 0 0", fontWeight: "600" }}>{th}</th>
//               ))}
//             </tr>
//           </thead>

//           <tbody>
//             {events.map((event) => (
//               <tr key={event._id} style={{ background: "#f9f9f9", transition: "all 0.3s ease", borderRadius: "10px" }}>
//                 <td style={{ padding: "12px" }}>
//                   <img src={event.image || "https://via.placeholder.com/100x60"} alt={event.title} style={{ width: "100px", height: "60px", objectFit: "cover", borderRadius: "6px" }} />
//                 </td>
//                 <td style={{ padding: "12px" }}>{event.title}</td>
//                 <td style={{ padding: "12px" }}>{event.subtitle}</td>
//                 <td style={{ padding: "12px", display: "flex", gap: "8px" }}>
//                   <button onClick={() => startEdit(event)} style={{ flex: "1", padding: "8px 0", borderRadius: "8px", border: "none", cursor: "pointer", background: "#a1c4fd", color: "#34495e", fontWeight: "600", fontSize: "14px" }}>Edit</button>
//                   <button onClick={() => deleteEvent(event._id)} style={{ flex: "1", padding: "8px 0", borderRadius: "8px", border: "none", cursor: "pointer", background: "#ff6b6b", color: "#fff", fontWeight: "600", fontSize: "14px" }}>Delete</button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default TrendingEvent;
