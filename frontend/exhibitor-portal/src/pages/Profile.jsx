// src/pages/Profile.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../component/Sidebar";
import Navbar from "../component/Navbar";

export default function Profile() {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    profilePic: "",
    companyName: "",
    companyAddress: "",
    website: "",
    companyDesc: "",
    industry: "",
  });

  const token = localStorage.getItem("token");

  // Fetch profile data from backend
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get("http://localhost:3000/auth/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setProfile(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProfile();
  }, [token]);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    try {
      const res = await axios.put(
        "http://localhost:3000/auth/profile",
        profile,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Profile updated successfully!");
      setProfile(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to update profile");
    }
  };

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "system-ui, sans-serif" }}>
      <Sidebar />

      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <Navbar />

        <div style={{ flex: 1, padding: "24px", backgroundColor: "#f3f4f6", overflowY: "auto" }}>
          <div style={{ maxWidth: 800, margin: "auto", backgroundColor: "#fff", padding: 24, borderRadius: 12, boxShadow: "0 2px 12px rgba(0,0,0,0.1)" }}>
            <h1 style={{ color: "#1f2937", marginBottom: 24 }}>Your Profile</h1>

            {/* Profile Picture */}
            <div style={{ marginBottom: 16, textAlign: "center" }}>
              <img
                src={profile.profilePic || "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=200&q=80"}
                alt="Profile"
                style={{ width: 120, height: 120, borderRadius: "50%", objectFit: "cover", border: "2px solid #4f46e5" }}
              />
            </div>

            {/* Personal Info */}
            <h3 style={{ color: "#4f46e5", marginBottom: 12 }}>Personal Information</h3>
            <input name="name" value={profile.name} onChange={handleChange} placeholder="Full Name" style={inputStyle} />
            <input name="email" value={profile.email} onChange={handleChange} placeholder="Email" style={inputStyle} />
            <input name="phone" value={profile.phone} onChange={handleChange} placeholder="Phone" style={inputStyle} />
            <input name="address" value={profile.address} onChange={handleChange} placeholder="Address" style={inputStyle} />

            {/* Company Info */}
            <h3 style={{ color: "#4f46e5", marginTop: 20, marginBottom: 12 }}>Company Information</h3>
            <input name="companyName" value={profile.companyName} onChange={handleChange} placeholder="Company Name" style={inputStyle} />
            <input name="companyAddress" value={profile.companyAddress} onChange={handleChange} placeholder="Company Address" style={inputStyle} />
            <input name="website" value={profile.website} onChange={handleChange} placeholder="Website" style={inputStyle} />
            <textarea name="companyDesc" value={profile.companyDesc} onChange={handleChange} placeholder="Company Description" style={textareaStyle} />
            <input name="industry" value={profile.industry} onChange={handleChange} placeholder="Industry" style={inputStyle} />

            <button onClick={handleSave} style={btnStyle}>Save Profile</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Styles
const inputStyle = {
  width: "100%",
  padding: 12,
  margin: "8px 0",
  borderRadius: 8,
  border: "1px solid #ccc",
  outline: "none",
};

const textareaStyle = {
  width: "100%",
  padding: 12,
  margin: "8px 0",
  borderRadius: 8,
  border: "1px solid #ccc",
  outline: "none",
  minHeight: 80,
};

const btnStyle = {
  padding: "12px 20px",
  backgroundColor: "#4f46e5",
  color: "#fff",
  border: "none",
  borderRadius: 8,
  cursor: "pointer",
  marginTop: 16,
  fontWeight: 600,
};
