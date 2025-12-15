// import React, { useState } from "react";
// import API from "../services/api";
// import { useNavigate } from "react-router-dom";

// export default function AddAnnouncement() {
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({ title: "", subtitle: "", image: "" });
//   const [loading, setLoading] = useState(false);

//   const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       const res = await API.post("/api/announcement/create", formData); // backend endpoint
//       console.log("API Response:", res.data);

//       alert("Announcement added successfully!");
//       navigate("/announcements"); // redirect to list page
//     } catch (err) {
//       console.error("Error adding announcement:", err);
//       alert("Failed to add announcement");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="form-container">
//       <h2>Add Announcement</h2>

//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           name="title"
//           placeholder="Enter Title"
//           value={formData.title}
//           onChange={handleChange}
//           required
//         />

//         <input
//           type="text"
//           name="subtitle"
//           placeholder="Enter Subtitle"
//           value={formData.subtitle}
//           onChange={handleChange}
//           required
//         />

//         <input
//           type="text"
//           name="image"
//           placeholder="Image URL"
//           value={formData.image}
//           onChange={handleChange}
//         />

//         <button type="submit" disabled={loading}>
//           {loading ? "Adding..." : "Add Announcement"}
//         </button>
//       </form>
//     </div>
//   );
// }


import React, { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function AddAnnouncement() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ 
    title: "", 
    subtitle: "", 
    image: "" 
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await API.post("/api/announcement/create", formData);
      alert("Announcement added successfully!");
      navigate("/announcements");
    } catch (err) {
      console.error("Error adding announcement:", err);
      alert("Failed to add announcement");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ml-64 p-10 min-h-screen bg-[#F1F6FF]">
      {/* Sidebar Space Added */}

      <div className="max-w-3xl mx-auto bg-white p-10 rounded-3xl shadow-xl border border-blue-100">
        
        <h2 className="text-3xl font-bold text-blue-700 mb-8">
          Add Announcement
        </h2>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-6"
        >
          {/* Title */}
          <div className="flex flex-col">
            <label className="text-sm font-semibold text-gray-600 mb-1">
              Title
            </label>
            <input
              type="text"
              name="title"
              placeholder="Enter Title"
              value={formData.title}
              onChange={handleChange}
              required
              className="p-3 border border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-300 outline-none"
            />
          </div>

          {/* Subtitle */}
          <div className="flex flex-col">
            <label className="text-sm font-semibold text-gray-600 mb-1">
              Subtitle
            </label>
            <input
              type="text"
              name="subtitle"
              placeholder="Enter Subtitle"
              value={formData.subtitle}
              onChange={handleChange}
              required
              className="p-3 border border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-300 outline-none"
            />
          </div>

          {/* Image URL */}
          <div className="flex flex-col">
            <label className="text-sm font-semibold text-gray-600 mb-1">
              Image URL
            </label>
            <input
              type="text"
              name="image"
              placeholder="Paste Image URL"
              value={formData.image}
              onChange={handleChange}
              className="p-3 border border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-300 outline-none"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="mt-4 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold shadow-md transition"
          >
            {loading ? "Adding..." : "Add Announcement"}
          </button>
        </form>
      </div>
    </div>
  );
}
