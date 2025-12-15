// import React, { useEffect, useState } from "react";
// import API from "../services/api";
// import Sidebar from "../components/Sidebar";

// export default function SpeakerPage() {
//   const [form, setForm] = useState({
//     name: "",
//     designation: "",
//     company: "",
//     photo: "",
//   });

//   const [speakers, setSpeakers] = useState([]);

//   // Fetch all speakers
//   useEffect(() => {
//     fetchSpeakers();
//   }, []);

//   const fetchSpeakers = async () => {
//     try {
//       const res = await API.get("http://localhost:3000/speakers/get");
//       const data = res.data?.data || res.data;

//       if (Array.isArray(data)) {
//         setSpeakers(data);
//       } else {
//         setSpeakers([]);
//         console.warn("Speakers data is not an array:", data);
//       }
//     } catch (err) {
//       console.error("Error fetching speakers:", err);
//       setSpeakers([]);
//     }
//   };

//   // Add new speaker
//   const addSpeaker = async () => {
//     try {
//       await API.post("http://localhost:3000/speakers/add", form);
//       setForm({ name: "", designation: "", company: "", photo: "" });
//       fetchSpeakers();
//     } catch (err) {
//       console.error("Error adding speaker:", err);
//     }
//   };

//   // Delete speaker
//   const deleteSpeaker = async (id) => {
//     try {
//       await API.delete(`/speakers/${id}`);
//       fetchSpeakers();
//     } catch (err) {
//       console.error("Error deleting speaker:", err);
//     }
//   };

//   return (
//     <div
//       style={{
//         display: "flex",
//         height: "100vh",
//         fontFamily: "system-ui, sans-serif",
//         background: "linear-gradient(to bottom, #c2e9fb, #a1c4fd)",
//       }}
//     >
//       <Sidebar />
//       <div style={{ flex: 1, padding: "24px", overflowY: "auto", marginLeft: "250px" }}>
//         {/* Add Speaker Form */}
//         <div
//           style={{
//             background: "#fff",
//             padding: "20px",
//             borderRadius: "12px",
//             boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
//             marginBottom: "24px",
//           }}
//         >
//           <h2 style={{ fontSize: "20px", fontWeight: "700", marginBottom: "16px" }}>
//             Add New Speaker
//           </h2>

//           <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
//             <input
//               style={inputStyle}
//               placeholder="Name"
//               value={form.name}
//               onChange={(e) => setForm({ ...form, name: e.target.value })}
//             />
//             <input
//               style={inputStyle}
//               placeholder="Designation"
//               value={form.designation}
//               onChange={(e) => setForm({ ...form, designation: e.target.value })}
//             />
//             <input
//               style={inputStyle}
//               placeholder="Company"
//               value={form.company}
//               onChange={(e) => setForm({ ...form, company: e.target.value })}
//             />
//             <input
//               style={inputStyle}
//               placeholder="Photo URL / Path"
//               value={form.photo}
//               onChange={(e) => setForm({ ...form, photo: e.target.value })}
//             />
//           </div>

//           <button style={addBtnStyle} onClick={addSpeaker}>
//             Add Speaker
//           </button>
//         </div>

//         {/* Speaker List */}
//         <div
//           style={{
//             background: "#fff",
//             padding: "20px",
//             borderRadius: "12px",
//             boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
//           }}
//         >
//           <h2 style={{ fontSize: "20px", fontWeight: "700", marginBottom: "16px" }}>
//             All Speakers
//           </h2>

//           <table style={{ width: "100%", borderCollapse: "collapse" }}>
//             <thead>
//               <tr style={{ background: "#7f8fdc", color: "#fff" }}>
//                 <th style={thStyle}>Photo</th>
//                 <th style={thStyle}>Name</th>
//                 <th style={thStyle}>Designation</th>
//                 <th style={thStyle}>Company</th>
//                 <th style={thStyle}>Actions</th>
//               </tr>
//             </thead>

//             <tbody>
//               {speakers.length > 0 ? (
//                 speakers.map((s) => (
//                   <tr key={s._id} style={{ borderBottom: "1px solid #e5e7eb" }}>
//                     <td style={tdStyle}>
//                       {s.photo ? (
//                         <img
//                           src={s.photo}
//                           alt={s.name}
//                           style={{ width: "48px", height: "48px", borderRadius: "8px", objectFit: "cover" }}
//                         />
//                       ) : (
//                         "—"
//                       )}
//                     </td>
//                     <td style={tdStyle}>{s.name}</td>
//                     <td style={tdStyle}>{s.designation}</td>
//                     <td style={tdStyle}>{s.company}</td>
//                     <td style={tdStyle}>
//                       <button
//                         style={deleteBtn}
//                         onClick={() => deleteSpeaker(s._id)}
//                       >
//                         Delete
//                       </button>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="5" style={{ textAlign: "center", padding: "12px", color: "#6b7280" }}>
//                     No speakers found
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }

// // Styles
// const inputStyle = {
//   padding: "8px 12px",
//   borderRadius: "8px",
//   border: "1px solid #d1d5db",
//   outline: "none",
//   fontSize: "14px",
// };

// const addBtnStyle = {
//   marginTop: "16px",
//   padding: "8px 16px",
//   backgroundColor: "#4f46e5",
//   color: "#fff",
//   fontWeight: "600",
//   borderRadius: "8px",
//   border: "none",
//   cursor: "pointer",
// };

// const thStyle = { padding: "12px", textAlign: "left", fontWeight: "600" };
// const tdStyle = { padding: "12px", fontSize: "14px" };
// const deleteBtn = {
//   padding: "6px 12px",
//   backgroundColor: "#ef4444",
//   color: "#fff",
//   border: "none",
//   borderRadius: "6px",
//   cursor: "pointer",
// };


import React, { useEffect, useState } from "react";

export default function SpeakerPage() {
  const [speakers, setSpeakers] = useState([]);
  const [form, setForm] = useState({
    name: "",
    designation: "",
    company: "",
    photo: "",
  });
  const [editingId, setEditingId] = useState(null);

  const fetchSpeakers = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/speakers");
      const data = await res.json();
      if (Array.isArray(data)) setSpeakers(data);
    } catch (err) {
      console.error("Error fetching speakers:", err);
    }
  };

  useEffect(() => {
    fetchSpeakers();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await fetch(`http://localhost:3000/api/speakers/${editingId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
        setEditingId(null);
      } else {
        await fetch("http://localhost:3000/api/speakers", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
      }
      setForm({ name: "", designation: "", company: "", photo: "" });
      fetchSpeakers();
    } catch (err) {
      console.error("Error saving speaker:", err);
    }
  };

  const handleEdit = (speaker) => {
    setForm({
      name: speaker.name,
      designation: speaker.designation,
      company: speaker.company,
      photo: speaker.photo,
    });
    setEditingId(speaker._id);
  };

  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:3000/api/speakers/${id}`, { method: "DELETE" });
      fetchSpeakers();
    } catch (err) {
      console.error("Error deleting speaker:", err);
    }
  };

  return (
    <div style={styles.page}>
      {/* Sidebar placeholder */}
      <div style={styles.sidebar}>Sidebar</div>

      {/* Main content */}
      <div style={styles.main}>
        <h1 style={styles.heading}>Speakers</h1>

        {/* Form */}
        <form style={styles.form} onSubmit={handleSubmit}>
          <input
            style={styles.input}
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            style={styles.input}
            name="designation"
            placeholder="Designation"
            value={form.designation}
            onChange={handleChange}
            required
          />
          <input
            style={styles.input}
            name="company"
            placeholder="Company"
            value={form.company}
            onChange={handleChange}
            required
          />
          <input
            style={styles.input}
            name="photo"
            placeholder="Photo URL"
            value={form.photo}
            onChange={handleChange}
            required
          />
          <button style={styles.button} type="submit">
            {editingId ? "Update Speaker" : "Add Speaker"}
          </button>
        </form>

        {/* Speakers Grid */}
        <div style={styles.grid}>
          {speakers.map((speaker) => (
            <div key={speaker._id} style={styles.card}>
              <img src={speaker.photo} alt={speaker.name} style={styles.photo} />
              <h2 style={styles.name}>{speaker.name}</h2>
              <p style={styles.designation}>{speaker.designation}</p>
              <p style={styles.company}>{speaker.company}</p>
              <div style={styles.actions}>
                <button
                  style={{ ...styles.actionBtn, backgroundColor: "#4CAF50" }}
                  onClick={() => handleEdit(speaker)}
                >
                  Edit
                </button>
                <button
                  style={{ ...styles.actionBtn, backgroundColor: "#f44336" }}
                  onClick={() => handleDelete(speaker._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Styles
const styles = {
  page: {
    display: "flex",
    minHeight: "100vh",
    background: "linear-gradient(to right, #ffffff)",
    fontFamily: "Arial, sans-serif",
  },
  sidebar: {
    width: "250px",
    backgroundColor: "#fff",
    color: "#fff",
    padding: "20px",
    boxSizing: "border-box",
    minHeight: "100vh",
  },
  main: {
    flex: 1,
    padding: "40px 30px",
    boxSizing: "border-box",
  },
  heading: {
    textAlign: "center",
    marginBottom: "30px",
    color: "#175ea4ff",
    fontSize: "32px",
    fontWeight: "bold",
  },
  form: {
    display: "flex",
    flexWrap: "wrap",
    gap: "15px",
    marginBottom: "40px",
    justifyContent: "center",
    backgroundColor: "#ffffff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 6px 12px rgba(0,0,0,0.1)",
  },
  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    width: "220px",
  },
  button: {
    padding: "12px 25px",
    border: "none",
    borderRadius: "8px",
    backgroundColor: "#007bff",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "bold",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "25px",
  },
  card: {
    backgroundColor: "#ffffff",
    padding: "25px 20px",
    borderRadius: "12px",
    boxShadow: "0 6px 12px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  photo: {
    width: "120px",
    height: "120px",
    borderRadius: "50%",
    objectFit: "cover",
    marginBottom: "15px",
    border: "2px solid #4d8cd0ff",
  },
  name: {
    fontSize: "20px",
    fontWeight: "bold",
    marginBottom: "8px",
    color: "#7faddbff",
  },
  designation: {
    color: "#555",
    marginBottom: "5px",
    fontStyle: "italic",
  },
  company: {
    color: "#777",
    fontStyle: "italic",
    marginBottom: "15px",
  },
  actions: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
  },
  actionBtn: {
    padding: "8px 14px",
    border: "none",
    borderRadius: "8px",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "bold",
  },
};
