// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const TeamMember = () => {
//   const [team, setTeam] = useState([]);
//   const [formData, setFormData] = useState({ name: "", role: "", img: "" });
//   const [editingId, setEditingId] = useState(null);

//   const API_URL = "http://localhost:3000/api/teammembers";

//   // Fetch all team members
//   const fetchTeam = async () => {
//     try {
//       const res = await axios.get(API_URL);
//       if (res.data.success) {
//         setTeam(res.data.team);
//       }
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   useEffect(() => {
//     fetchTeam();
//   }, []);

//   // Handle input change
//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   // Add new team member
//   const handleAdd = async () => {
//     try {
//       const res = await axios.post(`${API_URL}/create`, formData);
//       if (res.data.success) {
//         fetchTeam();
//         setFormData({ name: "", role: "", img: "" });
//       }
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // Edit a team member
//   const handleEdit = (member) => {
//     setEditingId(member._id);
//     setFormData({ name: member.name, role: member.role, img: member.img });
//   };

//   // Update a team member
//   const handleUpdate = async () => {
//     try {
//       const res = await axios.put(`${API_URL}/update/${editingId}`, formData);
//       if (res.data.success) {
//         fetchTeam();
//         setFormData({ name: "", role: "", img: "" });
//         setEditingId(null);
//       }
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // Delete a team member
//   const handleDelete = async (id) => {
//     try {
//       const res = await axios.delete(`${API_URL}/delete/${id}`);
//       if (res.data.success) {
//         fetchTeam();
//       }
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   return (
//     <div style={{ padding: "20px", fontFamily: "Arial" }}>
//       <h1>Team Members CRUD</h1>

//       {/* Form for Add/Edit */}
//       <div style={{ marginBottom: "20px" }}>
//         <input
//           type="text"
//           name="name"
//           placeholder="Name"
//           value={formData.name}
//           onChange={handleChange}
//           style={{ marginRight: "10px" }}
//         />
//         <input
//           type="text"
//           name="role"
//           placeholder="Role"
//           value={formData.role}
//           onChange={handleChange}
//           style={{ marginRight: "10px" }}
//         />
//         <input
//           type="text"
//           name="img"
//           placeholder="Image URL"
//           value={formData.img}
//           onChange={handleChange}
//           style={{ marginRight: "10px" }}
//         />
//         {editingId ? (
//           <button onClick={handleUpdate}>Update Member</button>
//         ) : (
//           <button onClick={handleAdd}>Add Member</button>
//         )}
//       </div>

//       {/* Team Members List */}
//       <div>
//         {team.map((member) => (
//           <div
//             key={member._id}
//             style={{
//               border: "1px solid #ccc",
//               padding: "10px",
//               marginBottom: "10px",
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "space-between",
//               borderRadius: "5px",
//             }}
//           >
//             <div style={{ display: "flex", alignItems: "center" }}>
//               <img
//                 src={member.img}
//                 alt={member.name}
//                 style={{ width: "50px", height: "50px", borderRadius: "50%", marginRight: "10px" }}
//               />
//               <div>
//                 <h3 style={{ margin: 0 }}>{member.name}</h3>
//                 <p style={{ margin: 0 }}>{member.role}</p>
//               </div>
//             </div>
//             <div>
//               <button onClick={() => handleEdit(member)} style={{ marginRight: "10px" }}>
//                 Edit
//               </button>
//               <button onClick={() => handleDelete(member._id)}>Delete</button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default TeamMember;


import React, { useEffect, useState } from "react";
import axios from "axios";

const TeamMember = () => {
  const [team, setTeam] = useState([]);
  const [formData, setFormData] = useState({ name: "", role: "", img: "" });
  const [editingId, setEditingId] = useState(null);

  const API_URL = "http://localhost:3000/api/teammembers";

  useEffect(() => {
    fetchTeam();
  }, []);

  const fetchTeam = async () => {
    try {
      const res = await axios.get(API_URL);
      if (res.data.success) {
        setTeam(res.data.team);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleAdd = async () => {
    try {
      const res = await axios.post(`${API_URL}/create`, formData);
      if (res.data.success) {
        fetchTeam();
        setFormData({ name: "", role: "", img: "" });
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (member) => {
    setEditingId(member._id);
    setFormData({ name: member.name, role: member.role, img: member.img });
  };

  const handleUpdate = async () => {
    try {
      const res = await axios.put(`${API_URL}/update/${editingId}`, formData);
      if (res.data.success) {
        fetchTeam();
        setFormData({ name: "", role: "", img: "" });
        setEditingId(null);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await axios.delete(`${API_URL}/delete/${id}`);
      if (res.data.success) fetchTeam();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-6 min-h-screen bg-[#f4f8ff] ml-64 transition-all">
      <h1 className="text-3xl font-bold text-blue-600 mb-6">Team Members</h1>

      {/* Form */}
      <div className="bg-white shadow-lg rounded-xl p-6 mb-6 border border-blue-100">
        <h2 className="text-xl font-semibold text-blue-700 mb-4">
          {editingId ? "Update Team Member" : "Add New Member"}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            name="name"
            placeholder="Name"
            className="input-box"
            value={formData.name}
            onChange={handleChange}
          />
          <input
            type="text"
            name="role"
            placeholder="Role"
            className="input-box"
            value={formData.role}
            onChange={handleChange}
          />
          <input
            type="text"
            name="img"
            placeholder="Image URL"
            className="input-box"
            value={formData.img}
            onChange={handleChange}
          />
        </div>

        {editingId ? (
          <button
            onClick={handleUpdate}
            className="btn-blue mt-4"
          >
            Update Member
          </button>
        ) : (
          <button
            onClick={handleAdd}
            className="btn-blue mt-4"
          >
            Add Member
          </button>
        )}
      </div>

      {/* Team List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {team.map((member) => (
          <div
            key={member._id}
            className="bg-white p-5 rounded-xl shadow-md border border-blue-100 flex items-center gap-4"
          >
            <img
              src={member.img}
              alt={member.name}
              className="w-16 h-16 rounded-full border-2 border-blue-300"
            />

            <div className="flex-1">
              <h3 className="text-lg font-semibold text-blue-700">
                {member.name}
              </h3>
              <p className="text-gray-600">{member.role}</p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(member)}
                className="btn-small bg-yellow-400 hover:bg-yellow-500"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(member._id)}
                className="btn-small bg-red-500 hover:bg-red-600 text-white"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Tailwind Custom Classes */}
      <style>{`
        .input-box {
          padding: 10px;
          border-radius: 10px;
          border: 1px solid #c7d7fe;
          background: #f9fbff;
          outline: none;
          transition: 0.2s;
        }
        .input-box:focus {
          border-color: #3b82f6;
          box-shadow: 0 0 4px #93c5fd;
        }

        .btn-blue {
          background: #3b82f6;
          color: white;
          padding: 10px 16px;
          border-radius: 10px;
          transition: 0.2s;
        }
        .btn-blue:hover {
          background: #2563eb;
        }

        .btn-small {
          padding: 6px 10px;
          border-radius: 8px;
          color: #fff;
          font-size: 13px;
        }
      `}</style>
    </div>
  );
};

export default TeamMember;
