// import React, { useState } from "react";

// const ProfilePage = () => {
//   // Mock user data
//   const [user, setUser] = useState({
//     name: "John Doe",
//     email: "john.doe@example.com",
//     role: "Admin",
//     company: "EventSphere",
//     bio: "Event manager passionate about expos and trade shows.",
//     avatar: "https://i.pravatar.cc/150?img=12",
//   });

//   const [editMode, setEditMode] = useState(false);

//   const handleChange = (e) => {
//     setUser({ ...user, [e.target.name]: e.target.value });
//   };

//   const handleSave = () => {
//     // For now, just exit edit mode
//     setEditMode(false);
//     // Later: send updated data to backend API
//     console.log("Updated profile:", user);
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 flex justify-center py-10">
//       <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-3xl">
//         <div className="flex items-center gap-6 mb-8">
//           <img
//             src={user.avatar}
//             alt="Profile"
//             className="w-24 h-24 rounded-full border-2 border-purple-300"
//           />
//           <div>
//             {editMode ? (
//               <input
//                 type="text"
//                 name="name"
//                 value={user.name}
//                 onChange={handleChange}
//                 className="text-2xl font-bold border-b-2 border-purple-300 focus:outline-none"
//               />
//             ) : (
//               <h2 className="text-2xl font-bold">{user.name}</h2>
//             )}
//             <p className="text-gray-500">{user.role}</p>
//           </div>
//         </div>

//         {/* Profile Details */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           <div>
//             <p className="text-gray-600 mb-1">Email</p>
//             {editMode ? (
//               <input
//                 type="email"
//                 name="email"
//                 value={user.email}
//                 onChange={handleChange}
//                 className="w-full px-3 py-2 border rounded-lg focus:outline-none border-purple-200"
//               />
//             ) : (
//               <p className="text-gray-800">{user.email}</p>
//             )}
//           </div>

//           <div>
//             <p className="text-gray-600 mb-1">Company</p>
//             {editMode ? (
//               <input
//                 type="text"
//                 name="company"
//                 value={user.company}
//                 onChange={handleChange}
//                 className="w-full px-3 py-2 border rounded-lg focus:outline-none border-purple-200"
//               />
//             ) : (
//               <p className="text-gray-800">{user.company}</p>
//             )}
//           </div>

//           <div className="md:col-span-2">
//             <p className="text-gray-600 mb-1">Bio</p>
//             {editMode ? (
//               <textarea
//                 name="bio"
//                 value={user.bio}
//                 onChange={handleChange}
//                 rows="3"
//                 className="w-full px-3 py-2 border rounded-lg focus:outline-none border-purple-200"
//               ></textarea>
//             ) : (
//               <p className="text-gray-800">{user.bio}</p>
//             )}
//           </div>
//         </div>

//         {/* Action Buttons */}
//         <div className="mt-6 flex justify-end gap-4">
//           {editMode ? (
//             <>
//               <button
//                 onClick={() => setEditMode(false)}
//                 className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100 transition"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleSave}
//                 className="px-4 py-2 rounded-lg bg-purple-500 text-white hover:bg-purple-600 transition"
//               >
//                 Save
//               </button>
//             </>
//           ) : (
//             <button
//               onClick={() => setEditMode(true)}
//               className="px-4 py-2 rounded-lg bg-purple-500 text-white hover:bg-purple-600 transition"
//             >
//               Edit Profile
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProfilePage;
import React, { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "./../components/Sidebar";

const Profile = () => {
  // Sidebar State
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  // User State with default role Organizer
  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    bio: "",
    role: "organizer", // default role
    profilePic:
      "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=200&q=80",
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch Profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) throw new Error("You must be logged in.");

        const { data } = await axios.get("http://localhost:3000/auth/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });

        // Merge backend data safely, keep default role if missing
        setUser(prev => ({
          ...prev,
          ...data,
          role: data.role || prev.role,
        }));
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // Handle Input Change
  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  // Update Profile
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("You must be logged in.");

      const updateData = {
        name: user.name,
        phone: user.phone,
        address: user.address,
        bio: user.bio,
      };

      const { data } = await axios.put(
        "http://localhost:3000/auth/profile",
        updateData,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setUser(prev => ({
        ...prev,
        ...data,
        role: data.role || prev.role,
      }));
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  if (loading)
    return <p style={{ textAlign: "center", marginTop: "50px" }}>Loading...</p>;

  return (
    <div style={styles.container}>
      {/* Sidebar */}
      <Sidebar sidebarOpen={sidebarOpen} toggleSidebar={toggleSidebar} />

      {/* Main Content */}
      <div
        style={{
          ...styles.mainContent,
          marginLeft: sidebarOpen ? 220 : 0,
          transition: "0.3s",
        }}
      >
        <div style={{ backgroundColor: "#F3F7FF", minHeight: "100vh" }}>
          {/* HEADER */}
          <div
            style={{
              backgroundImage: "linear-gradient(135deg, #74b9ff, #a29bfe)",
              padding: "110px 20px",
              textAlign: "center",
              color: "white",
              marginBottom: "50px",
              borderBottomLeftRadius: "40px",
              borderBottomRightRadius: "40px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
            }}
          >
            <h1 style={{ fontSize: "3rem", fontWeight: "800" }}>
              My <span style={{ color: "#fff" }}>Profile</span>
            </h1>
            <p style={{ fontSize: "1.1rem", opacity: 0.95 }}>
              Manage & update your personal information
            </p>
          </div>

          {/* PROFILE CARD */}
          <div
            style={{
              maxWidth: "900px",
              margin: "0 auto 80px auto",
              padding: "30px",
              background: "white",
              borderRadius: "20px",
              boxShadow: "0 15px 35px rgba(0,0,0,0.08)",
            }}
          >
            {/* Profile Image */}
            <div style={{ textAlign: "center", marginBottom: "25px" }}>
              <img
                src={user.profilePic}
                alt="Profile"
                style={{
                  width: "130px",
                  height: "130px",
                  borderRadius: "50%",
                  border: "5px solid #74b9ff",
                  objectFit: "cover",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
                }}
              />
            </div>

            {/* Error Message */}
            {error && (
              <p style={{ color: "red", textAlign: "center", marginBottom: "15px" }}>
                {error}
              </p>
            )}

            {/* FORM */}
            <form onSubmit={handleSubmit}>
              <InputField
                label="Full Name"
                name="name"
                value={user.name}
                onChange={handleChange}
              />

              <InputField
                label="Email (readonly)"
                name="email"
                value={user.email}
                readOnly
                disabled
                bg="#F1F1F1"
              />

              <InputField
                label="Phone"
                name="phone"
                value={user.phone}
                onChange={handleChange}
              />

              <InputField
                label="Address"
                name="address"
                value={user.address}
                onChange={handleChange}
              />

              

              <button
                type="submit"
                style={{
                  background: "linear-gradient(135deg, #74b9ff, #a29bfe)",
                  color: "white",
                  padding: "12px 25px",
                  borderRadius: "10px",
                  fontSize: "15px",
                  fontWeight: "600",
                  marginTop: "10px",
                  width: "180px",
                  boxShadow: "0 5px 15px rgba(116,185,255,0.4)",
                }}
              >
                Save Profile
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

// Input Component
const InputField = ({ label, name, value, onChange, readOnly, disabled, bg }) => (
  <div style={{ marginBottom: "20px" }}>
    <label
      style={{
        display: "block",
        marginBottom: "6px",
        fontWeight: "600",
        color: "#444",
      }}
    >
      {label}
    </label>

    <input
      type="text"
      name={name}
      value={value}
      onChange={onChange}
      readOnly={readOnly}
      disabled={disabled}
      style={{
        width: "100%",
        padding: "12px",
        border: "1px solid #cfd8ff",
        borderRadius: "10px",
        fontSize: "14px",
        backgroundColor: bg || "#F9FBFF",
        transition: "0.3s",
      }}
      onFocus={(e) => (e.target.style.borderColor = "#74b9ff")}
      onBlur={(e) => (e.target.style.borderColor = "#cfd8ff")}
    />
  </div>
);

const styles = {
  container: {
    display: "flex",
    backgroundColor: "#F3F7FF",
  },
  mainContent: {
    flexGrow: 1,
    padding: "20px",
  },
};

export default Profile;
