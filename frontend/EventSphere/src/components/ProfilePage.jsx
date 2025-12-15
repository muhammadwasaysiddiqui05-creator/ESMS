// import React, { useState } from "react";
// import Footer from "../components/Footer";

// const Profile = () => {
//   // Dummy user data (replace with API data)
//   const [user, setUser] = useState({
//     name: "John Doe",
//     email: "john.doe@example.com",
//     phone: "+1 234 567 890",
//     profilePic: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80",
//   });

//   const handleUpdate = (e) => {
//     e.preventDefault();
//     // Implement API update logic here
//     alert("Profile updated successfully!");
//   };

//   return (
//     <div style={{ backgroundColor: "#F5F5F5", minHeight: "100vh" }}>
//       {/* Hero Section */}
//       <div
//         style={{
//           backgroundImage:
//             "linear-gradient(to bottom right, rgba(10,10,40,0.75), rgba(30,20,60,0.85)), url('/mnt/data/ee.PNG')",
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//           padding: "120px 20px",
//           textAlign: "center",
//           color: "white",
//           marginBottom: "50px",
//         }}
//       >
//         <h1 style={{ fontSize: "3rem", fontWeight: "800" }}>
//           My <span style={{ color: "#F8B324" }}>Profile</span>
//         </h1>
//         <p style={{ fontSize: "1.2rem", marginTop: "10px", opacity: 0.9 }}>
//           View and manage your account information with EventSphere Management.
//         </p>
//       </div>

//       {/* Profile Form */}
//       <div
//         style={{
//           maxWidth: "700px",
//           margin: "0 auto",
//           background: "#FFFFFF",
//           borderRadius: "15px",
//           padding: "40px 30px",
//           boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
//           marginBottom: "80px",
//         }}
//       >
//         <div style={{ textAlign: "center", marginBottom: "30px" }}>
//           <img
//             src={user.profilePic}
//             alt="Profile"
//             style={{
//               width: "120px",
//               height: "120px",
//               borderRadius: "50%",
//               objectFit: "cover",
//               border: "4px solid #F8B324",
//             }}
//           />
//         </div>

//         <form onSubmit={handleUpdate}>
//           <div className="mb-3">
//             <label style={{ fontWeight: "600" }}>Name</label>
//             <input
//               type="text"
//               className="form-control"
//               value={user.name}
//               onChange={(e) => setUser({ ...user, name: e.target.value })}
//               required
//             />
//           </div>

//           <div className="mb-3">
//             <label style={{ fontWeight: "600" }}>Email</label>
//             <input
//               type="email"
//               className="form-control"
//               value={user.email}
//               onChange={(e) => setUser({ ...user, email: e.target.value })}
//               required
//             />
//           </div>

//           <div className="mb-3">
//             <label style={{ fontWeight: "600" }}>Phone</label>
//             <input
//               type="tel"
//               className="form-control"
//               value={user.phone}
//               onChange={(e) => setUser({ ...user, phone: e.target.value })}
//             />
//           </div>

//           <div className="mb-3">
//             <label style={{ fontWeight: "600" }}>Profile Picture URL</label>
//             <input
//               type="text"
//               className="form-control"
//               value={user.profilePic}
//               onChange={(e) => setUser({ ...user, profilePic: e.target.value })}
//             />
//           </div>

//           <button
//             type="submit"
//             className="btn w-100"
//             style={{ backgroundColor: "#F8B324", color: "#fff", fontWeight: "600" }}
//           >
//             Update Profile
//           </button>
//         </form>
//       </div>

//       <Footer />
//     </div>
//   );
// };

// export default Profile;



import React, { useEffect, useState } from "react";
import Footer from "../components/Footer";
import Navbar from "./Navbar";
import axios from "axios";

const Profile = () => {
  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    bio: "",
    profilePic:
      "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=200&q=80",
  });

  const [loading, setLoading] = useState(true);

  // Fetch logged-in user profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) throw new Error("No token found, please login.");

        const { data } = await axios.get("http://localhost:3000/auth/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });

        // Merge fetched data
        setUser((prev) => ({ ...prev, ...data }));
      } catch (error) {
        console.error("Profile fetch error:", error);
        alert(error.response?.data?.message || error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("No token found, please login.");

      const updateData = {
        name: user.name,
        phone: user.phone,
        address: user.address,
        bio: user.bio,
      };

      const { data } = await axios.put(
        "http://localhost:3000/auth/profile",
        updateData,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert("Profile updated successfully!");
      setUser((prev) => ({ ...prev, ...data }));
    } catch (error) {
      console.error("Profile update error:", error);
      alert(error.response?.data?.message || error.message);
    }
  };

  if (loading)
    return (
      <p style={{ textAlign: "center", marginTop: "50px" }}>Loading...</p>
    );

  return (
    <>
      <Navbar />
      <div style={{ backgroundColor: "#F5F5F5", minHeight: "100vh" }}>
        {/* Header */}
        <div
          style={{
            backgroundImage:
              "linear-gradient(to bottom right, rgba(10,10,40,0.75), rgba(30,20,60,0.85)), url('/mnt/data/ee.PNG')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            padding: "120px 20px",
            textAlign: "center",
            color: "white",
            marginBottom: "40px",
          }}
        >
          <h1 style={{ fontSize: "3rem", fontWeight: "800" }}>
            My <span style={{ color: "#F8B324" }}>Profile</span>
          </h1>
          <p style={{ fontSize: "1.2rem", opacity: 0.9 }}>
            View and update your personal information
          </p>
        </div>

        {/* Profile Form */}
        <div
          style={{
            maxWidth: "1000px",
            margin: "0 auto 80px auto",
            display: "flex",
            flexWrap: "wrap",
            gap: "30px",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              flex: "1 1 500px",
              background: "#fff",
              borderRadius: "15px",
              padding: "30px",
              boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
            }}
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div style={{ textAlign: "center", marginBottom: "20px" }}>
                <img
                  src={user.profilePic}
                  alt="Profile"
                  style={{
                    width: "120px",
                    height: "120px",
                    borderRadius: "50%",
                    objectFit: "cover",
                    border: "4px solid #F8B324",
                  }}
                />
              </div>

              <div style={{ marginBottom: "20px" }}>
  <label
    style={{
      display: "block",
      marginBottom: "6px",
      fontWeight: "600",
      color: "#333",
      fontSize: "14px",
    }}
  >
    Name
  </label>
  <input
    type="text"
    name="name"
    value={user.name}
    onChange={handleChange}
    style={{
      width: "100%",
      padding: "10px 12px",
      border: "1px solid #ccc",
      borderRadius: "8px",
      fontSize: "14px",
      transition: "0.3s",
    }}
    onFocus={(e) => (e.target.style.borderColor = "#4A2E80")}
    onBlur={(e) => (e.target.style.borderColor = "#ccc")}
  />
</div>

<div style={{ marginBottom: "20px" }}>
  <label
    style={{
      display: "block",
      marginBottom: "6px",
      fontWeight: "600",
      color: "#333",
      fontSize: "14px",
    }}
  >
    Email (readonly)
  </label>
  <input
    type="email"
    name="email"
    value={user.email}
    readOnly
    style={{
      width: "100%",
      padding: "10px 12px",
      border: "1px solid #ccc",
      borderRadius: "8px",
      fontSize: "14px",
      backgroundColor: "#f5f5f5",
      color: "#555",
    }}
  />
</div>

<div style={{ marginBottom: "20px" }}>
  <label
    style={{
      display: "block",
      marginBottom: "6px",
      fontWeight: "600",
      color: "#333",
      fontSize: "14px",
    }}
  >
    Phone
  </label>
  <input
    type="text"
    name="phone"
    value={user.phone}
    onChange={handleChange}
    style={{
      width: "100%",
      padding: "10px 12px",
      border: "1px solid #ccc",
      borderRadius: "8px",
      fontSize: "14px",
      transition: "0.3s",
    }}
    onFocus={(e) => (e.target.style.borderColor = "#4A2E80")}
    onBlur={(e) => (e.target.style.borderColor = "#ccc")}
  />
</div>

<div style={{ marginBottom: "20px" }}>
  <label
    style={{
      display: "block",
      marginBottom: "6px",
      fontWeight: "600",
      color: "#333",
      fontSize: "14px",
    }}
  >
    Address
  </label>
  <input
    type="text"
    name="address"
    value={user.address}
    onChange={handleChange}
    style={{
      width: "100%",
      padding: "10px 12px",
      border: "1px solid #ccc",
      borderRadius: "8px",
      fontSize: "14px",
      transition: "0.3s",
    }}
    onFocus={(e) => (e.target.style.borderColor = "#4A2E80")}
    onBlur={(e) => (e.target.style.borderColor = "#ccc")}
  />
</div>



              

              <button
                type="submit"
                style={{
                  backgroundColor: "#4A2E80",
                  color: "white",
                  padding: "10px 20px",
                  borderRadius: "8px",
                  marginTop: "10px",
                  fontWeight: "600",
                }}
              >
                Save Profile
              </button>
            </form>
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
};

export default Profile;
