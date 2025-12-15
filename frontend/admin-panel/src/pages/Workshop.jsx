// import React, { useEffect, useState } from "react";
// import axios from "axios";

// /**
//  * Workshop.jsx
//  * Single-file React CRUD UI for workshops
//  *
//  * Endpoints used (based on your backend):
//  * GET    http://localhost:3000/api/workshops
//  * POST   http://localhost:3000/api/workshops/create
//  * PUT    http://localhost:3000/api/workshops/update/:id
//  * DELETE http://localhost:3000/api/workshops/delete/:id
//  */

// const API_BASE = "http://localhost:3000/api/workshops";

// const emptyForm = {
//   title: "",
//   category: "",
//   shortDescription: "",
//   speakerName: "",
//   date: "",
//   startTime: "",
//   endTime: "",
//   venueName: "",
//   city: "",
//   address: "",
//   workshopType: "free", // "free" or "paid"
//   price: 0,
//   availableSeats: 0,
//   thumbnailImage: "",
//   submittedBy: "",
// };

// export default function Workshop() {
//   const [workshops, setWorkshops] = useState([]);
//   const [form, setForm] = useState({ ...emptyForm });
//   const [editId, setEditId] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [previewImage, setPreviewImage] = useState("");

//   // Fetch all workshops
//   const fetchWorkshops = async () => {
//     try {
//       setLoading(true);
//       const res = await axios.get(API_BASE);
//       if (res.data && res.data.workshops) setWorkshops(res.data.workshops);
//       else setWorkshops([]);
//     } catch (err) {
//       console.error("Fetch error:", err);
//       alert("Failed to fetch workshops. Check console for details.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchWorkshops();
//   }, []);

//   // Handle form input
//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     // keep numeric fields as numbers
//     if (["price", "availableSeats"].includes(name)) {
//       setForm((s) => ({ ...s, [name]: value === "" ? "" : Number(value) }));
//     } else {
//       setForm((s) => ({ ...s, [name]: value }));
//     }

//     if (name === "thumbnailImage") setPreviewImage(value);
//     if (name === "workshopType" && value === "free") {
//       setForm((s) => ({ ...s, price: 0 }));
//     }
//   };

//   // Validate required fields (basic)
//   const validate = () => {
//     if (!form.title.trim()) return "Title is required";
//     if (!form.category.trim()) return "Category is required";
//     if (!form.shortDescription.trim()) return "Short description is required";
//     if (!form.speakerName.trim()) return "Speaker name is required";
//     if (!form.date.trim()) return "Date is required";
//     if (!form.startTime.trim()) return "Start time is required";
//     if (!form.endTime.trim()) return "End time is required";
//     if (!form.venueName.trim()) return "Venue name is required";
//     if (!form.city.trim()) return "City is required";
//     if (!form.workshopType) return "Select workshop type";
//     if (form.workshopType === "paid" && (!form.price || form.price <= 0))
//       return "Price must be greater than 0 for paid workshops";
//     if (!form.availableSeats || form.availableSeats <= 0)
//       return "Available seats must be greater than 0";
//     return null;
//   };

//   // Create or Update
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const err = validate();
//     if (err) return alert(err);

//     try {
//       setLoading(true);
//       if (editId) {
//         // Update
//         const res = await axios.put(`${API_BASE}/update/${editId}`, form);
//         alert("Workshop updated");
//       } else {
//         // Create
//         const res = await axios.post(`${API_BASE}/create`, form);
//         alert("Workshop created");
//       }
//       setForm({ ...emptyForm });
//       setEditId(null);
//       setPreviewImage("");
//       fetchWorkshops();
//     } catch (error) {
//       console.error("Submit error:", error);
//       alert("Save failed. See console for details.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Delete
//   const handleDelete = async (id) => {
//     if (!window.confirm("Delete this workshop?")) return;
//     try {
//       setLoading(true);
//       await axios.delete(`${API_BASE}/delete/${id}`);
//       alert("Workshop deleted");
//       fetchWorkshops();
//     } catch (err) {
//       console.error("Delete error:", err);
//       alert("Delete failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Set form to edit mode
//   const handleEdit = (w) => {
//     setEditId(w._id);
//     setForm({
//       title: w.title || "",
//       category: w.category || "",
//       shortDescription: w.shortDescription || "",
//       speakerName: w.speakerName || "",
//       date: w.date || "",
//       startTime: w.startTime || "",
//       endTime: w.endTime || "",
//       venueName: w.venueName || "",
//       city: w.city || "",
//       address: w.address || "",
//       workshopType: w.workshopType || "free",
//       price: w.price ?? 0,
//       availableSeats: w.availableSeats ?? 0,
//       thumbnailImage: w.thumbnailImage || "",
//       submittedBy: w.submittedBy || "",
//     });
//     setPreviewImage(w.thumbnailImage || "");
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   // Reset form
//   const handleCancelEdit = () => {
//     setEditId(null);
//     setForm({ ...emptyForm });
//     setPreviewImage("");
//   };

//   return (
//     <div style={{ fontFamily: "Inter, Roboto, Arial, sans-serif", padding: 20 }}>
//       <h2 style={{ textAlign: "center", marginBottom: 18 }}>
//         Workshops — Manage (Add / Edit / Delete)
//       </h2>

//       {/* FORM */}
//       <form
//         onSubmit={handleSubmit}
//         style={{
//           maxWidth: 980,
//           margin: "0 auto 30px auto",
//           padding: 18,
//           borderRadius: 10,
//           background: "#ffffff",
//           boxShadow: "0 6px 20px rgba(0,0,0,0.05)",
//           border: "1px solid #eee",
//         }}
//       >
//         <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
//           <input
//             name="title"
//             placeholder="Workshop Title *"
//             value={form.title}
//             onChange={handleChange}
//             style={inputStyle}
//             required
//           />
//           <input
//             name="category"
//             placeholder="Category * (e.g. Design, Marketing)"
//             value={form.category}
//             onChange={handleChange}
//             style={inputStyle}
//             required
//           />
//           <textarea
//             name="shortDescription"
//             placeholder="Short Description *"
//             value={form.shortDescription}
//             onChange={handleChange}
//             style={{ ...inputStyle, gridColumn: "1 / 3", minHeight: 70 }}
//             required
//           />
//           <input
//             name="speakerName"
//             placeholder="Speaker Name *"
//             value={form.speakerName}
//             onChange={handleChange}
//             style={inputStyle}
//           />
//           <input
//             name="date"
//             type="date"
//             placeholder="Date *"
//             value={form.date}
//             onChange={handleChange}
//             style={inputStyle}
//             required
//           />
//           <input
//             name="startTime"
//             placeholder="Start Time * (e.g. 14:00 or 2:00 PM)"
//             value={form.startTime}
//             onChange={handleChange}
//             style={inputStyle}
//             required
//           />
//           <input
//             name="endTime"
//             placeholder="End Time *"
//             value={form.endTime}
//             onChange={handleChange}
//             style={inputStyle}
//             required
//           />
//           <input
//             name="venueName"
//             placeholder="Venue Name *"
//             value={form.venueName}
//             onChange={handleChange}
//             style={inputStyle}
//             required
//           />
//           <input
//             name="city"
//             placeholder="City *"
//             value={form.city}
//             onChange={handleChange}
//             style={inputStyle}
//             required
//           />
//           <input
//             name="address"
//             placeholder="Address (optional)"
//             value={form.address}
//             onChange={handleChange}
//             style={inputStyle}
//           />
//           <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
//             <label style={{ marginRight: 8, minWidth: 95 }}>Type *</label>
//             <select
//               name="workshopType"
//               value={form.workshopType}
//               onChange={handleChange}
//               style={{ padding: 10, borderRadius: 6, border: "1px solid #ddd", flex: 1 }}
//             >
//               <option value="free">Free</option>
//               <option value="paid">Paid</option>
//             </select>
//           </div>

//           <input
//             name="price"
//             type="number"
//             placeholder="Price (PKR) — only for paid"
//             value={form.price}
//             onChange={handleChange}
//             style={inputStyle}
//             min="0"
//             disabled={form.workshopType === "free"}
//           />

//           <input
//             name="availableSeats"
//             type="number"
//             placeholder="Available Seats *"
//             value={form.availableSeats}
//             onChange={handleChange}
//             style={inputStyle}
//             min="1"
//             required
//           />

//           <input
//             name="thumbnailImage"
//             placeholder="Thumbnail Image URL"
//             value={form.thumbnailImage}
//             onChange={handleChange}
//             style={inputStyle}
//           />

//           <input
//             name="submittedBy"
//             placeholder="Submitted By (user id)"
//             value={form.submittedBy}
//             onChange={handleChange}
//             style={inputStyle}
//           />
//         </div>

//         {/* image preview and action buttons */}
//         <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
//           <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
//             {previewImage ? (
//               <img
//                 src={previewImage}
//                 alt="preview"
//                 style={{ width: 96, height: 64, objectFit: "cover", borderRadius: 6, border: "1px solid #e6e6e6" }}
//                 onError={() => setPreviewImage("")}
//               />
//             ) : (
//               <div style={{ width: 96, height: 64, borderRadius: 6, border: "1px dashed #ddd", display: "flex", alignItems: "center", justifyContent: "center", color: "#999" }}>
//                 Preview
//               </div>
//             )}
//             <small style={{ color: "#666" }}>
//               Tip: you can paste an image URL above to preview.
//             </small>
//           </div>

//           <div style={{ display: "flex", gap: 8 }}>
//             {editId && (
//               <button type="button" onClick={handleCancelEdit} style={secondaryBtn}>
//                 Cancel
//               </button>
//             )}

//             <button type="submit" style={primaryBtn} disabled={loading}>
//               {editId ? (loading ? "Updating..." : "Update Workshop") : (loading ? "Saving..." : "Create Workshop")}
//             </button>
//           </div>
//         </div>
//       </form>

//       {/* WORKSHOPS LIST */}
//       <div style={{ maxWidth: 1100, margin: "0 auto" }}>
//         <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
//           <h3 style={{ margin: 0 }}>All Workshops</h3>
//           <div style={{ color: "#666" }}>{workshops.length} item(s)</div>
//         </div>

//         {loading && !workshops.length ? (
//           <div style={{ textAlign: "center", padding: 30 }}>Loading...</div>
//         ) : (
//           <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 16 }}>
//             {workshops.map((w) => (
//               <div key={w._id} style={{ background: "#fff", borderRadius: 10, padding: 14, border: "1px solid #eee", boxShadow: "0 4px 18px rgba(15,15,15,0.03)" }}>
//                 <div style={{ display: "flex", gap: 12 }}>
//                   <div style={{ minWidth: 110 }}>
//                     {w.thumbnailImage ? (
//                       <img src={w.thumbnailImage} alt={w.title} style={{ width: 110, height: 78, objectFit: "cover", borderRadius: 8 }} />
//                     ) : (
//                       <div style={{ width: 110, height: 78, borderRadius: 8, background: "#f5f5f5", display: "flex", alignItems: "center", justifyContent: "center", color: "#999" }}>
//                         No Image
//                       </div>
//                     )}
//                   </div>

//                   <div style={{ flex: 1 }}>
//                     <h4 style={{ margin: "0 0 6px 0" }}>{w.title}</h4>
//                     <div style={{ color: "#666", fontSize: 13, marginBottom: 8 }}>{w.category} • {w.speakerName}</div>
//                     <div style={{ color: "#444", fontSize: 14, marginBottom: 8 }}>{w.shortDescription}</div>

//                     <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 6 }}>
//                       <small style={{ color: "#777" }}>{w.date} {w.startTime ? `| ${w.startTime}` : ""} {w.endTime ? `- ${w.endTime}` : ""}</small>
//                       <small style={{ color: "#777" }}>• {w.venueName}, {w.city}</small>
//                       <small style={{ color: "#777" }}>• Seats: {w.availableSeats}</small>
//                       <small style={{ color: "#777" }}>{w.workshopType === "paid" ? `• Price: ${w.price}` : "• Free"}</small>
//                     </div>
//                   </div>
//                 </div>

//                 {/* actions */}
//                 <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
//                   <button onClick={() => handleEdit(w)} style={actionEditBtn}>Edit</button>
//                   <button onClick={() => handleDelete(w._id)} style={actionDeleteBtn}>Delete</button>
//                 </div>
//               </div>
//             ))}

//             {workshops.length === 0 && !loading && (
//               <div style={{ gridColumn: "1 / -1", textAlign: "center", padding: 30, color: "#666" }}>
//                 No workshops found.
//               </div>
//             )}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// /* ---------- Styles ---------- */
// const inputStyle = {
//   padding: "10px 12px",
//   borderRadius: 8,
//   border: "1px solid #e6e6e6",
//   outline: "none",
//   fontSize: 14,
// };

// const primaryBtn = {
//   background: "#007bff",
//   color: "#fff",
//   border: "none",
//   padding: "10px 14px",
//   borderRadius: 8,
//   cursor: "pointer",
// };

// const secondaryBtn = {
//   background: "#f3f3f3",
//   color: "#333",
//   border: "1px solid #e6e6e6",
//   padding: "10px 14px",
//   borderRadius: 8,
//   cursor: "pointer",
// };

// const actionEditBtn = {
//   background: "#17a2b8",
//   color: "#fff",
//   border: "none",
//   padding: "8px 12px",
//   borderRadius: 6,
//   cursor: "pointer",
// };

// const actionDeleteBtn = {
//   background: "#dc3545",
//   color: "#fff",
//   border: "none",
//   padding: "8px 12px",
//   borderRadius: 6,
//   cursor: "pointer",
// };

import React, { useEffect, useState } from "react";
import axios from "axios";

const API_BASE = "http://localhost:3000/api/workshops";

const emptyForm = {
  title: "",
  category: "",
  shortDescription: "",
  speakerName: "",
  date: "",
  startTime: "",
  endTime: "",
  venueName: "",
  city: "",
  address: "",
  workshopType: "free",
  price: 0,
  availableSeats: 0,
  thumbnailImage: "",
  submittedBy: "",
};

export default function Workshop() {
  const [workshops, setWorkshops] = useState([]);
  const [form, setForm] = useState({ ...emptyForm });
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [previewImage, setPreviewImage] = useState("");

  const fetchWorkshops = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API_BASE);
      setWorkshops(res.data.workshops || []);
    } catch (err) {
      console.error("Fetch error:", err);
      alert("Failed to fetch workshops.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkshops();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (["price", "availableSeats"].includes(name)) {
      setForm((s) => ({ ...s, [name]: value === "" ? "" : Number(value) }));
    } else {
      setForm((s) => ({ ...s, [name]: value }));
    }
    if (name === "thumbnailImage") setPreviewImage(value);
    if (name === "workshopType" && value === "free") setForm((s) => ({ ...s, price: 0 }));
  };

  const validate = () => {
    if (!form.title.trim()) return "Title is required";
    if (!form.category.trim()) return "Category is required";
    if (!form.shortDescription.trim()) return "Short description is required";
    if (!form.speakerName.trim()) return "Speaker name is required";
    if (!form.date.trim()) return "Date is required";
    if (!form.startTime.trim()) return "Start time is required";
    if (!form.endTime.trim()) return "End time is required";
    if (!form.venueName.trim()) return "Venue name is required";
    if (!form.city.trim()) return "City is required";
    if (!form.workshopType) return "Select workshop type";
    if (form.workshopType === "paid" && (!form.price || form.price <= 0))
      return "Price must be greater than 0 for paid workshops";
    if (!form.availableSeats || form.availableSeats <= 0)
      return "Available seats must be greater than 0";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const err = validate();
    if (err) return alert(err);

    try {
      setLoading(true);
      if (editId) await axios.put(`${API_BASE}/update/${editId}`, form);
      else await axios.post(`${API_BASE}/create`, form);

      alert(editId ? "Workshop updated" : "Workshop created");
      setForm({ ...emptyForm });
      setEditId(null);
      setPreviewImage("");
      fetchWorkshops();
    } catch (error) {
      console.error("Submit error:", error);
      alert("Save failed");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this workshop?")) return;
    try {
      setLoading(true);
      await axios.delete(`${API_BASE}/delete/${id}`);
      alert("Workshop deleted");
      fetchWorkshops();
    } catch (err) {
      console.error("Delete error:", err);
      alert("Delete failed");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (w) => {
    setEditId(w._id);
    setForm({ ...emptyForm, ...w, price: w.price ?? 0, availableSeats: w.availableSeats ?? 0 });
    setPreviewImage(w.thumbnailImage || "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancelEdit = () => {
    setEditId(null);
    setForm({ ...emptyForm });
    setPreviewImage("");
  };

  return (
    <div style={{ fontFamily: "Inter, Roboto, Arial", padding: 20, background: "#f0f6ff", minHeight: "100vh" }}>
      <h2 style={{ textAlign: "center", marginBottom: 30, color: "#1d3557", fontSize: 28, fontWeight: 600 }}>
        Workshops — Manage
      </h2>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        style={{
          maxWidth: 1000,
          margin: "0 auto 40px",
          padding: 24,
          borderRadius: 16,
          background: "#ffffff",
          boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
          border: "1px solid #cce0ff",
        }}
      >
        <h3 style={{ marginBottom: 20, color: "#007bff" }}>{editId ? "Edit Workshop" : "Create New Workshop"}</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <input name="title" placeholder="Workshop Title *" value={form.title} onChange={handleChange} style={inputStyle} required />
          <input name="category" placeholder="Category *" value={form.category} onChange={handleChange} style={inputStyle} required />
          <textarea name="shortDescription" placeholder="Short Description *" value={form.shortDescription} onChange={handleChange} style={{ ...inputStyle, gridColumn: "1 / 3", minHeight: 80 }} required />
          <input name="speakerName" placeholder="Speaker Name *" value={form.speakerName} onChange={handleChange} style={inputStyle} required />
          <input name="date" type="date" value={form.date} onChange={handleChange} style={inputStyle} required />
          <input name="startTime" type="time" placeholder="Start Time *" value={form.startTime} onChange={handleChange} style={inputStyle} required />
          <input name="endTime" type="time" placeholder="End Time *" value={form.endTime} onChange={handleChange} style={inputStyle} required />
          <input name="venueName" placeholder="Venue Name *" value={form.venueName} onChange={handleChange} style={inputStyle} required />
          <input name="city" placeholder="City *" value={form.city} onChange={handleChange} style={inputStyle} required />
          <input name="address" placeholder="Address (optional)" value={form.address} onChange={handleChange} style={inputStyle} />
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <label style={{ minWidth: 90 }}>Type *</label>
            <select name="workshopType" value={form.workshopType} onChange={handleChange} style={selectStyle}>
              <option value="free">Free</option>
              <option value="paid">Paid</option>
            </select>
          </div>
          <input name="price" type="number" placeholder="Price (PKR)" value={form.price} onChange={handleChange} style={inputStyle} disabled={form.workshopType === "free"} min="0" />
          <input name="availableSeats" type="number" placeholder="Available Seats *" value={form.availableSeats} onChange={handleChange} style={inputStyle} min="1" required />
          <input name="thumbnailImage" placeholder="Thumbnail Image URL" value={form.thumbnailImage} onChange={handleChange} style={inputStyle} />
          <input name="submittedBy" placeholder="Submitted By" value={form.submittedBy} onChange={handleChange} style={inputStyle} />
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {previewImage ? (
              <img src={previewImage} alt="preview" style={{ width: 96, height: 64, objectFit: "cover", borderRadius: 6, border: "1px solid #cce0ff" }} onError={() => setPreviewImage("")} />
            ) : (
              <div style={previewBox}>Preview</div>
            )}
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            {editId && <button type="button" onClick={handleCancelEdit} style={secondaryBtn}>Cancel</button>}
            <button type="submit" style={primaryBtn}>{editId ? (loading ? "Updating..." : "Update Workshop") : (loading ? "Saving..." : "Create Workshop")}</button>
          </div>
        </div>
      </form>

      {/* WORKSHOPS LIST */}
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <h3 style={{ margin: 0, color: "#1d3557" }}>All Workshops</h3>
          <div style={{ color: "#666" }}>{workshops.length} item(s)</div>
        </div>

        {loading && !workshops.length ? (
          <div style={{ textAlign: "center", padding: 30 }}>Loading...</div>
        ) : (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(480px, 1fr))",
            gap: 24,
            alignItems: "start"
          }}>
            {workshops.map((w) => (
              <div key={w._id} style={{ ...cardStyle, cursor: "default" }}>
                <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                  {w.thumbnailImage ? (
                    <img src={w.thumbnailImage} alt={w.title} style={{ width: 160, height: 100, objectFit: "cover", borderRadius: 8 }} />
                  ) : (
                    <div style={{ width: 160, height: 100, borderRadius: 8, background: "#f5f5f5", display: "flex", alignItems: "center", justifyContent: "center", color: "#999" }}>No Image</div>
                  )}
                  <div style={{ flex: 1, minWidth: 250 }}>
                    <h4 style={{ margin: "0 0 6px 0", color: "#1d3557", fontWeight: 600 }}>{w.title}</h4>
                    <div style={{ color: "#666", fontSize: 13, marginBottom: 6 }}>{w.category} • {w.speakerName}</div>
                    <div style={{ color: "#444", fontSize: 14, marginBottom: 8 }}>{w.shortDescription}</div>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 6, fontSize: 13, color: "#777" }}>
                      <span>{w.date} {w.startTime ? `| ${w.startTime}` : ""} {w.endTime ? `- ${w.endTime}` : ""}</span>
                      <span>• {w.venueName}, {w.city}</span>
                      <span>• Seats: {w.availableSeats}</span>
                      <span>{w.workshopType === "paid" ? `• Price: ${w.price}` : "• Free"}</span>
                    </div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                  <button onClick={() => handleEdit(w)} style={actionEditBtn}>Edit</button>
                  <button onClick={() => handleDelete(w._id)} style={actionDeleteBtn}>Delete</button>
                </div>
              </div>
            ))}
            {workshops.length === 0 && !loading && <div style={{ gridColumn: "1 / -1", textAlign: "center", padding: 30, color: "#666" }}>No workshops found.</div>}
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- Styles ---------- */
const inputStyle = {
  padding: "12px 14px",
  borderRadius: 10,
  border: "1px solid #cce0ff",
  outline: "none",
  fontSize: 14,
  background: "#f9fcff",
  transition: "all 0.3s",
};
const selectStyle = { ...inputStyle, padding: 12 };
const primaryBtn = {
  background: "#007bff",
  color: "#fff",
  border: "none",
  padding: "10px 18px",
  borderRadius: 10,
  cursor: "pointer",
  transition: "all 0.3s",
};
const secondaryBtn = {
  background: "#f3f3f3",
  color: "#333",
  border: "1px solid #cce0ff",
  padding: "10px 18px",
  borderRadius: 10,
  cursor: "pointer",
  transition: "all 0.3s",
};
const previewBox = {
  width: 96,
  height: 64,
  borderRadius: 6,
  border: "1px dashed #cce0ff",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#999",
};
const cardStyle = {
  background: "#fff",
  borderRadius: 14,
  padding: 18,
  border: "1px solid #cce0ff",
  boxShadow: "0 8px 25px rgba(0,0,0,0.05)",
  transition: "all 0.3s",
};
const actionEditBtn = {
  background: "#17a2b8",
  color: "#fff",
  border: "none",
  padding: "8px 14px",
  borderRadius: 8,
  cursor: "pointer",
  transition: "all 0.3s",
};
const actionDeleteBtn = {
  background: "#dc3545",
  color: "#fff",
  border: "none",
  padding: "8px 14px",
  borderRadius: 8,
  cursor: "pointer",
  transition: "all 0.3s",
};
