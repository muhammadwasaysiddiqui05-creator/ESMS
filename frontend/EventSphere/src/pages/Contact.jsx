import React, { useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebookF, faTwitter, faInstagram } from "@fortawesome/free-brands-svg-icons";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [errors, setErrors] = useState({});

  const contactInfo = [
    { label: "Address", value: "Karachi, Pakistan" },
    { label: "Email", value: "exclusive@gmail.com" },
    { label: "Phone", value: "+880123456789" },
  ];

  const socialLinks = [
    { platform: "Facebook", url: "https://facebook.com", icon: faFacebookF },
    { platform: "Twitter", url: "https://twitter.com", icon: faTwitter },
    { platform: "Instagram", url: "https://instagram.com", icon: faInstagram },
  ];

  const businessHours = [
    { day: "Monday - Friday", hours: "9:00 AM - 6:00 PM" },
    { day: "Saturday", hours: "10:00 AM - 4:00 PM" },
    { day: "Sunday", hours: "Closed" },
  ];

  const validate = () => {
    let newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Invalid email format";

    if (!formData.subject.trim()) newErrors.subject = "Subject is required";

    if (!formData.message.trim()) newErrors.message = "Message is required";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      const res = await axios.post("http://localhost:3000/api/contact/add", formData);
      alert(res.data.message);

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: ""
      });

      setErrors({});
    } catch (err) {
      console.error(err);
      alert("Failed to send message!");
    }
  };

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  return (
    <>
      <Navbar />

      <div style={{ backgroundColor: "#F5F5F5", padding: "60px 20px" }}>
        <h2
          style={{
            textAlign: "center",
            marginBottom: "40px",
            color: "#4A2E80",
            fontSize: "2.5rem",
            fontWeight: "700",
          }}
        >
          Contact Us
        </h2>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            maxWidth: "1100px",
            margin: "0 auto",
            gap: "40px",
          }}
        >
          {/* Left Section */}
          <div style={{ flex: "1 1 400px", minWidth: "300px" }}>
            <h4 style={{ color: "#4A2E80", marginBottom: "15px" }}>Get In Touch</h4>
            <p style={{ color: "#1D1A3A", lineHeight: 1.6 }}>
              Have any questions? We'd love to hear from you!
            </p>

            <ul style={{ listStyle: "none", padding: 0, color: "#1D1A3A", lineHeight: 2 }}>
              {contactInfo.map((info, i) => (
                <li key={i}>
                  <strong>{info.label}:</strong> {info.value}
                </li>
              ))}
            </ul>

            {/* Social Links */}
            <h4 style={{ marginTop: "25px", color: "#4A2E80" }}>Follow Us</h4>
            <div style={{ display: "flex", gap: "15px" }}>
              {socialLinks.map((s, i) => (
                <a
                  key={i}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  style={{ fontSize: "1.5rem", color: "#4A2E80" }}
                >
                  <FontAwesomeIcon icon={s.icon} />
                </a>
              ))}
            </div>

            {/* Business Hours */}
            <h4 style={{ marginTop: "25px", color: "#4A2E80" }}>Business Hours</h4>
            <ul style={{ listStyle: "none", padding: 0 }}>
              {businessHours.map((bh, i) => (
                <li key={i}>
                  {bh.day}: {bh.hours}
                </li>
              ))}
            </ul>

            {/* Google Map */}
            <div
              style={{
                marginTop: "25px",
                borderRadius: "15px",
                overflow: "hidden",
                height: "250px",
              }}
            >
              <iframe
                title="office-map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3623.123456789!2d67.001234!3d24.860123!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33f123456789%3A0xabcdef123456789!2sKarachi!5e0!3m2!1sen!2s!4v1691234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
              ></iframe>
            </div>
          </div>

          {/* Right Section - Form */}
          <div
            style={{
              flex: "1 1 400px",
              minWidth: "300px",
              backgroundColor: "#FFFFFF",
              padding: "30px",
              borderRadius: "15px",
              boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
            }}
          >
            <form onSubmit={handleSubmit}>
              {/* Name */}
              <div style={{ marginBottom: "15px" }}>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    padding: "12px 15px",
                    borderRadius: "10px",
                    border: errors.name ? "1px solid red" : "1px solid #ccc",
                    fontSize: "1rem",
                  }}
                />
                {errors.name && (
                  <p style={{ color: "red", marginTop: "5px" }}>{errors.name}</p>
                )}
              </div>

              {/* Email */}
              <div style={{ marginBottom: "15px" }}>
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    padding: "12px 15px",
                    borderRadius: "10px",
                    border: errors.email ? "1px solid red" : "1px solid #ccc",
                    fontSize: "1rem",
                  }}
                />
                {errors.email && (
                  <p style={{ color: "red", marginTop: "5px" }}>{errors.email}</p>
                )}
              </div>

              {/* Subject */}
              <div style={{ marginBottom: "15px" }}>
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    padding: "12px 15px",
                    borderRadius: "10px",
                    border: errors.subject ? "1px solid red" : "1px solid #ccc",
                    fontSize: "1rem",
                  }}
                />
                {errors.subject && (
                  <p style={{ color: "red", marginTop: "5px" }}>{errors.subject}</p>
                )}
              </div>

              {/* Message */}
              <div style={{ marginBottom: "15px" }}>
                <textarea
                  rows="4"
                  name="message"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    padding: "12px 15px",
                    borderRadius: "10px",
                    border: errors.message ? "1px solid red" : "1px solid #ccc",
                    fontSize: "1rem",
                    resize: "none",
                  }}
                ></textarea>
                {errors.message && (
                  <p style={{ color: "red", marginTop: "5px" }}>{errors.message}</p>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                style={{
                  width: "100%",
                  backgroundColor: "#F8B324",
                  border: "none",
                  padding: "12px 20px",
                  borderRadius: "30px",
                  fontSize: "1rem",
                  fontWeight: "600",
                  cursor: "pointer",
                  color: "#1D1A3A",
                  transition: "0.3s",
                }}
                onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#F8C046")}
                onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#F8B324")}
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Contact;
