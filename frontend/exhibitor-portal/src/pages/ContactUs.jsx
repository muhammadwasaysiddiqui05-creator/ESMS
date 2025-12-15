import React, { useState } from "react";
import axios from "axios";
import Sidebar from './../component/Sidebar';
import Navbar from './../component/Navbar';

const ExhibitorContact = () => {
  const [formData, setFormData] = useState({
    name: localStorage.getItem("name") || "",
    email: localStorage.getItem("email") || "",
    subject: "",
    message: "",
    role: "exhibitor",
  });

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg("");
    setErrorMsg("");

    try {
      await axios.post("http://localhost:3000/api/contact/add", formData);
      setSuccessMsg("Your message has been sent successfully!");
      setFormData({ ...formData, subject: "", message: "" });
    } catch (err) {
      console.error(err);
      setErrorMsg("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "system-ui, sans-serif", background: "#f7f5ff" }}>
      <Sidebar />
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <Navbar />

        <div style={{ flex: 1, display: "flex", justifyContent: "center", alignItems: "center", padding: "40px" }}>
          <div
            style={{
              width: "100%",
              maxWidth: "650px",
              background: "linear-gradient(135deg, #f8f5ff, #ffffff)",
              borderRadius: "20px",
              padding: "40px",
              boxShadow: "0 15px 35px rgba(100, 81, 255, 0.15)",
            }}
          >
            <h2 style={{ textAlign: "center", color: "#4A2E80", fontWeight: 700, marginBottom: "30px" }}>
              Contact Us (Exhibitor)
            </h2>

            {successMsg && (
              <div
                style={{
                  backgroundColor: "#EDE6FF",
                  color: "#4A2E80",
                  borderRadius: "10px",
                  padding: "10px 15px",
                  marginBottom: "20px",
                  textAlign: "center",
                  fontWeight: 500,
                }}
              >
                {successMsg}
              </div>
            )}
            {errorMsg && (
              <div
                style={{
                  backgroundColor: "#FFEDED",
                  color: "#EF4444",
                  borderRadius: "10px",
                  padding: "10px 15px",
                  marginBottom: "20px",
                  textAlign: "center",
                  fontWeight: 500,
                }}
              >
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                style={{
                  borderRadius: "12px",
                  border: "1px solid #D8BFFF",
                  padding: "12px 15px",
                  fontSize: "15px",
                  outline: "none",
                  transition: "0.3s",
                }}
                onFocus={(e) => (e.target.style.borderColor = "#B79FFF")}
                onBlur={(e) => (e.target.style.borderColor = "#D8BFFF")}
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
                style={{
                  borderRadius: "12px",
                  border: "1px solid #D8BFFF",
                  padding: "12px 15px",
                  fontSize: "15px",
                  outline: "none",
                  transition: "0.3s",
                }}
                onFocus={(e) => (e.target.style.borderColor = "#B79FFF")}
                onBlur={(e) => (e.target.style.borderColor = "#D8BFFF")}
              />

              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                required
                style={{
                  borderRadius: "12px",
                  border: "1px solid #D8BFFF",
                  padding: "12px 15px",
                  fontSize: "15px",
                  outline: "none",
                  transition: "0.3s",
                }}
                onFocus={(e) => (e.target.style.borderColor = "#B79FFF")}
                onBlur={(e) => (e.target.style.borderColor = "#D8BFFF")}
              />

              <textarea
                name="message"
                rows="6"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                required
                style={{
                  borderRadius: "12px",
                  border: "1px solid #D8BFFF",
                  padding: "12px 15px",
                  fontSize: "15px",
                  outline: "none",
                  transition: "0.3s",
                  resize: "none",
                }}
                onFocus={(e) => (e.target.style.borderColor = "#B79FFF")}
                onBlur={(e) => (e.target.style.borderColor = "#D8BFFF")}
              />

              <button
                type="submit"
                disabled={loading}
                style={{
                  backgroundColor: "#B79FFF",
                  color: "#fff",
                  fontWeight: 600,
                  borderRadius: "12px",
                  padding: "12px 0",
                  fontSize: "16px",
                  cursor: "pointer",
                  transition: "0.3s",
                }}
                onMouseEnter={(e) => (e.target.style.backgroundColor = "#A16EFF")}
                onMouseLeave={(e) => (e.target.style.backgroundColor = "#B79FFF")}
              >
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExhibitorContact;
