// import React, { useEffect, useState } from "react";
// import API from "../services/api";

// export default function AnnouncementList() {
//   const [announcements, setAnnouncements] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [editId, setEditId] = useState(null); // id of announcement being edited
//   const [editData, setEditData] = useState({ title: "", subtitle: "", image: "" });

//   // Fetch all announcements
//   const fetchAnnouncements = async () => {
//     try {
//       const res = await API.get("/api/announcement");
//       setAnnouncements(res.data);
//     } catch (err) {
//       console.error(err);
//       alert("Failed to fetch announcements");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Delete announcement
//   const deleteAnnouncement = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this announcement?")) return;
//     try {
//       await API.delete(`/api/announcement/${id}`);
//       alert("Deleted successfully!");
//       fetchAnnouncements();
//     } catch (err) {
//       console.error(err);
//       alert("Failed to delete");
//     }
//   };

//   // Start editing an announcement
//   const startEdit = (ann) => {
//     setEditId(ann._id);
//     setEditData({ title: ann.title, subtitle: ann.subtitle, image: ann.image || "" });
//   };

//   // Handle edit input change
//   const handleChange = (e) => {
//     setEditData({ ...editData, [e.target.name]: e.target.value });
//   };

//   // Save edited announcement
//   const saveEdit = async () => {
//     try {
//       await API.put(`/api/announcement/${editId}`, editData);
//       alert("Announcement updated!");
//       setEditId(null);
//       fetchAnnouncements();
//     } catch (err) {
//       console.error(err);
//       alert("Failed to update");
//     }
//   };

//   useEffect(() => {
//     fetchAnnouncements();
//   }, []);

//   if (loading) return <p style={{ textAlign: "center", marginTop: "40px" }}>Loading announcements...</p>;

//   return (
//     <div style={{ maxWidth: "1000px", margin: "40px auto", padding: "0 20px" }}>
//       <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Announcements</h2>

//       {announcements.length === 0 ? (
//         <p style={{ textAlign: "center" }}>No announcements found</p>
//       ) : (
//         <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(250px,1fr))", gap: "20px" }}>
//           {announcements.map((ann) => (
//             <div key={ann._id} style={{
//               border: "1px solid #ddd",
//               borderRadius: "8px",
//               padding: "15px",
//               boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
//               backgroundColor: "#fff",
//               display: "flex",
//               flexDirection: "column",
//               alignItems: "center"
//             }}>
//               {editId === ann._id ? (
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
//                   {editData.image && <img src={editData.image} alt="Preview" style={{ width: "100%", maxHeight: "150px", objectFit: "cover", marginBottom: "10px", borderRadius: "5px" }} />}
//                   <div style={{ display: "flex", gap: "10px" }}>
//                     <button onClick={saveEdit} style={{ padding: "5px 10px", backgroundColor: "#1B2A41", color: "#F8B500", border: "none", borderRadius: "4px", cursor: "pointer" }}>Save</button>
//                     <button onClick={() => setEditId(null)} style={{ padding: "5px 10px", backgroundColor: "#ccc", color: "#000", border: "none", borderRadius: "4px", cursor: "pointer" }}>Cancel</button>
//                   </div>
//                 </>
//               ) : (
//                 <>
//                   {ann.image && <img src={ann.image} alt={ann.title} style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "5px" }} />}
//                   <h3 style={{ margin: "10px 0 5px 0", textAlign: "center" }}>{ann.title}</h3>
//                   <p style={{ textAlign: "center", color: "#555" }}>{ann.subtitle}</p>
//                   <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
//                     <button onClick={() => startEdit(ann)} style={{ padding: "5px 10px", backgroundColor: "#F8B500", color: "#1B2A41", border: "none", borderRadius: "4px", cursor: "pointer" }}>Edit</button>
//                     <button onClick={() => deleteAnnouncement(ann._id)} style={{ padding: "5px 10px", backgroundColor: "#FF4D4D", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" }}>Delete</button>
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

import React, { useEffect, useState } from "react";
import API from "../services/api";

export default function AnnouncementList() {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({
    title: "",
    subtitle: "",
    image: ""
  });

  const fetchAnnouncements = async () => {
    try {
      const res = await API.get("/api/announcement");
      setAnnouncements(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch announcements");
    } finally {
      setLoading(false);
    }
  };

  const deleteAnnouncement = async (id) => {
    if (!window.confirm("Are you sure you want to delete?")) return;
    try {
      await API.delete(`/api/announcement/${id}`);
      alert("Deleted successfully!");
      fetchAnnouncements();
    } catch (err) {
      alert("Failed to delete");
    }
  };

  const startEdit = (ann) => {
    setEditId(ann._id);
    setEditData({
      title: ann.title,
      subtitle: ann.subtitle,
      image: ann.image || "",
    });
  };

  const handleChange = (e) =>
    setEditData({ ...editData, [e.target.name]: e.target.value });

  const saveEdit = async () => {
    try {
      await API.put(`/api/announcement/${editId}`, editData);
      alert("Announcement updated!");
      setEditId(null);
      fetchAnnouncements();
    } catch (err) {
      alert("Failed to update");
    }
  };

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  if (loading)
    return (
      <p className="text-center mt-10 text-blue-600 font-semibold">
        Loading announcements...
      </p>
    );

  return (
    <div className="ml-64 p-10 min-h-screen bg-[#F1F6FF]">
      {/* Page Title */}
      <h2 className="text-3xl font-bold text-blue-700 mb-8 text-center">
        Announcements
      </h2>

      {/* Announcements Grid */}
      {announcements.length === 0 ? (
        <p className="text-center text-gray-600">No announcements found</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {announcements.map((ann) => (
            <div
              key={ann._id}
              className="bg-white shadow-[0_4px_20px_rgba(0,0,0,0.08)] border border-blue-100 rounded-2xl p-5 transition hover:shadow-xl"
            >
              {/* EDIT CARD */}
              {editId === ann._id ? (
                <div className="flex flex-col gap-3">
                  <input
                    type="text"
                    name="title"
                    placeholder="Title"
                    value={editData.title}
                    onChange={handleChange}
                    className="p-3 border border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none"
                  />

                  <input
                    type="text"
                    name="subtitle"
                    placeholder="Subtitle"
                    value={editData.subtitle}
                    onChange={handleChange}
                    className="p-3 border border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none"
                  />

                  <input
                    type="text"
                    name="image"
                    placeholder="Image URL"
                    value={editData.image}
                    onChange={handleChange}
                    className="p-3 border border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none"
                  />

                  {editData.image && (
                    <img
                      src={editData.image}
                      className="w-full h-40 object-cover rounded-xl mt-2"
                    />
                  )}

                  <div className="flex gap-3 mt-4">
                    <button
                      onClick={saveEdit}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditId(null)}
                      className="flex-1 bg-gray-300 hover:bg-gray-400 text-black py-2 rounded-xl"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {/* Normal Card */}
                  {ann.image && (
                    <img
                      src={ann.image}
                      alt={ann.title}
                      className="w-full h-40 object-cover rounded-xl mb-4"
                    />
                  )}

                  <h3 className="text-xl font-bold text-gray-800 text-center">
                    {ann.title}
                  </h3>

                  <p className="text-gray-600 text-center mt-1">
                    {ann.subtitle}
                  </p>

                  <div className="flex justify-center gap-3 mt-5">
                    <button
                      onClick={() => startEdit(ann)}
                      className="px-4 py-2 bg-blue-100 text-blue-700 rounded-xl hover:bg-blue-200"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteAnnouncement(ann._id)}
                      className="px-4 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
