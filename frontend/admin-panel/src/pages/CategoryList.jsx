// import React, { useEffect, useState } from "react";
// import API from "../services/api";

// export default function CategoryList() {
//   const [categories, setCategories] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [editId, setEditId] = useState(null); // category being edited
//   const [editData, setEditData] = useState({
//     title: "",
//     subtitle: "",
//     image: "",
//     description: "",
//     venue: "",
//     date: "",
//     speakers: [],
//   });

//   // Fetch all categories
//   const fetchCategories = async () => {
//     try {
//       const res = await API.get("/api/category");
//       setCategories(res.data || []);
//     } catch (err) {
//       console.error("Failed to fetch categories:", err);
//       alert("Failed to fetch categories");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Delete category
//   const deleteCategory = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this category?")) return;
//     try {
//       await API.delete(`/api/category/${id}`);
//       alert("Deleted successfully!");
//       fetchCategories();
//     } catch (err) {
//       console.error("Failed to delete category:", err);
//       alert("Failed to delete category");
//     }
//   };

//   // Start editing
//   const startEdit = (cat) => {
//     setEditId(cat._id);
//     setEditData({
//       title: cat.title || "",
//       subtitle: cat.subtitle || "",
//       image: cat.image || "",
//       description: cat.description || "",
//       venue: cat.venue || "",
//       date: cat.date || "",
//       speakers: cat.speakers || [],
//     });
//   };

//   // Handle input change
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     if (name === "speakers") {
//       setEditData({ ...editData, speakers: value.split(",").map((s) => s.trim()) });
//     } else {
//       setEditData({ ...editData, [name]: value });
//     }
//   };

//   // Save edited category
//   const saveEdit = async () => {
//     try {
//       await API.put(`/api/category/${editId}`, editData);
//       alert("Category updated successfully!");
//       setEditId(null);
//       fetchCategories();
//     } catch (err) {
//       console.error("Failed to update category:", err);
//       alert("Failed to update category");
//     }
//   };

//   useEffect(() => {
//     fetchCategories();
//   }, []);

//   if (loading) return <p style={{ textAlign: "center", marginTop: "40px" }}>Loading categories...</p>;

//   return (
//     <div style={{ maxWidth: "1000px", margin: "40px auto", padding: "0 20px" }}>
//       <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Categories</h2>

//       {categories.length === 0 ? (
//         <p style={{ textAlign: "center" }}>No categories found</p>
//       ) : (
//         <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(250px,1fr))", gap: "20px" }}>
//           {categories.map((cat) => (
//             <div
//               key={cat._id}
//               style={{
//                 border: "1px solid #ddd",
//                 borderRadius: "8px",
//                 padding: "15px",
//                 boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
//                 backgroundColor: "#fff",
//                 display: "flex",
//                 flexDirection: "column",
//                 alignItems: "center",
//               }}
//             >
//               {editId === cat._id ? (
//                 <>
//                   <input
//                     type="text"
//                     name="title"
//                     value={editData.title}
//                     onChange={handleChange}
//                     placeholder="Title"
//                     style={{ width: "100%", marginBottom: "10px", padding: "5px" }}
//                   />
//                   <input
//                     type="text"
//                     name="subtitle"
//                     value={editData.subtitle}
//                     onChange={handleChange}
//                     placeholder="Subtitle"
//                     style={{ width: "100%", marginBottom: "10px", padding: "5px" }}
//                   />
//                   <input
//                     type="text"
//                     name="image"
//                     value={editData.image}
//                     onChange={handleChange}
//                     placeholder="Image URL"
//                     style={{ width: "100%", marginBottom: "10px", padding: "5px" }}
//                   />
//                   {editData.image && (
//                     <img
//                       src={editData.image}
//                       alt="Preview"
//                       style={{ width: "100%", maxHeight: "150px", objectFit: "cover", marginBottom: "10px", borderRadius: "5px" }}
//                     />
//                   )}
//                   <textarea
//                     name="description"
//                     value={editData.description}
//                     onChange={handleChange}
//                     placeholder="Description"
//                     style={{ width: "100%", marginBottom: "10px", padding: "5px" }}
//                   />
//                   <input
//                     type="text"
//                     name="venue"
//                     value={editData.venue}
//                     onChange={handleChange}
//                     placeholder="Venue"
//                     style={{ width: "100%", marginBottom: "10px", padding: "5px" }}
//                   />
//                   <input
//                     type="text"
//                     name="date"
//                     value={editData.date}
//                     onChange={handleChange}
//                     placeholder="Date"
//                     style={{ width: "100%", marginBottom: "10px", padding: "5px" }}
//                   />
//                   <input
//                     type="text"
//                     name="speakers"
//                     value={editData.speakers.join(", ")}
//                     onChange={handleChange}
//                     placeholder="Speakers (comma separated)"
//                     style={{ width: "100%", marginBottom: "10px", padding: "5px" }}
//                   />
//                   <div style={{ display: "flex", gap: "10px" }}>
//                     <button
//                       onClick={saveEdit}
//                       style={{ padding: "5px 10px", backgroundColor: "#1B2A41", color: "#F8B500", border: "none", borderRadius: "4px", cursor: "pointer" }}
//                     >
//                       Save
//                     </button>
//                     <button
//                       onClick={() => setEditId(null)}
//                       style={{ padding: "5px 10px", backgroundColor: "#ccc", color: "#000", border: "none", borderRadius: "4px", cursor: "pointer" }}
//                     >
//                       Cancel
//                     </button>
//                   </div>
//                 </>
//               ) : (
//                 <>
//                   {cat.image && <img src={cat.image} alt={cat.title} style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "5px" }} />}
//                   <h3 style={{ margin: "10px 0 5px 0", textAlign: "center" }}>{cat.title}</h3>
//                   <p style={{ textAlign: "center", color: "#555" }}>{cat.subtitle}</p>
//                   <p style={{ textAlign: "center", color: "#555" }}>{cat.description}</p>
//                   <p style={{ textAlign: "center", color: "#555" }}>Venue: {cat.venue}</p>
//                   <p style={{ textAlign: "center", color: "#555" }}>Date: {cat.date}</p>
//                   <p style={{ textAlign: "center", color: "#555" }}>Speakers: {cat.speakers?.join(", ")}</p>
//                   <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
//                     <button
//                       onClick={() => startEdit(cat)}
//                       style={{ padding: "5px 10px", backgroundColor: "#F8B500", color: "#1B2A41", border: "none", borderRadius: "4px", cursor: "pointer" }}
//                     >
//                       Edit
//                     </button>
//                     <button
//                       onClick={() => deleteCategory(cat._id)}
//                       style={{ padding: "5px 10px", backgroundColor: "#FF4D4D", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" }}
//                     >
//                       Delete
//                     </button>
//                   </div>
//                 </>
//               )}
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }
