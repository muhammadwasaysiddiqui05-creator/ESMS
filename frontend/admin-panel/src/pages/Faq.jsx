

import React, { useEffect, useState } from "react";
import axios from "axios";

const Faq = () => {
  const [faqs, setFaqs] = useState([]);
  const [formData, setFormData] = useState({ question: "", answer: "", category: "" });
  const [editingId, setEditingId] = useState(null);

  const API_URL = "http://localhost:3000/api/faqs";

  const fetchFaqs = async () => {
    try {
      const res = await axios.get(API_URL);
      if (res.data.success) setFaqs(res.data.faqs);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchFaqs();
  }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleAdd = async () => {
    try {
      const res = await axios.post(`${API_URL}/create`, formData);
      if (res.data.success) {
        fetchFaqs();
        setFormData({ question: "", answer: "", category: "" });
      }
    } catch (err) { console.error(err); }
  };

  const handleEdit = (faq) => {
    setEditingId(faq._id);
    setFormData({ question: faq.question, answer: faq.answer, category: faq.category });
  };

  const handleUpdate = async () => {
    try {
      const res = await axios.put(`${API_URL}/update/${editingId}`, formData);
      if (res.data.success) {
        fetchFaqs();
        setFormData({ question: "", answer: "", category: "" });
        setEditingId(null);
      }
    } catch (err) { console.error(err); }
  };

  const handleDelete = async (id) => {
    try {
      const res = await axios.delete(`${API_URL}/delete/${id}`);
      if (res.data.success) fetchFaqs();
    } catch (err) { console.error(err); }
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Arial, sans-serif", maxWidth: "950px", margin: "0 auto", background: "#f0f6ff", minHeight: "100vh" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px", color: "#1d3557" }}>FAQ Management</h1>

      {/* Add/Edit Form */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "12px",
          marginBottom: "30px",
          background: "#fff",
          padding: "22px",
          borderRadius: "14px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
        }}
      >
        {["question","answer","category"].map((field, i) => (
          <input
            key={i}
            type="text"
            name={field}
            placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
            value={formData[field]}
            onChange={handleChange}
            style={{
              flex: field === "category" ? "1 1 160px" : "1 1 260px",
              padding: "12px",
              borderRadius: "10px",
              border: "1px solid #d0e4ff",
              background: "#f0f6ff",
              fontSize: "14px",
              outline: "none",
            }}
          />
        ))}
        <button
          onClick={editingId ? handleUpdate : handleAdd}
          style={{
            padding: "12px 28px",
            borderRadius: "10px",
            border: "none",
            background: editingId ? "#4dabf7" : "#74c0fc",
            color: "#fff",
            fontWeight: "600",
            cursor: "pointer",
            transition: "all 0.2s",
          }}
          onMouseOver={(e) => (e.target.style.opacity = 0.9)}
          onMouseOut={(e) => (e.target.style.opacity = 1)}
        >
          {editingId ? "Update FAQ" : "Add FAQ"}
        </button>
      </div>

      {/* FAQ List */}
      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        {faqs.map((faq) => (
          <div
            key={faq._id}
            style={{
              border: "1px solid #d0e4ff",
              padding: "22px",
              borderRadius: "14px",
              background: "#fff",
              boxShadow: "0 6px 15px rgba(0,0,0,0.05)",
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "translateY(-3px)";
              e.currentTarget.style.boxShadow = "0 8px 25px rgba(0,0,0,0.1)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 6px 15px rgba(0,0,0,0.05)";
            }}
          >
            <h3 style={{ margin: "0 0 10px 0", color: "#1d3557" }}>{faq.question}</h3>
            <p style={{ margin: "0 0 5px 0", color: "#555" }}>{faq.answer}</p>
            <p style={{ margin: "0 0 12px 0", fontStyle: "italic", color: "#6c757d" }}>Category: {faq.category}</p>
            <div style={{ display: "flex", gap: "12px" }}>
              <button
                onClick={() => handleEdit(faq)}
                style={{
                  padding: "8px 18px",
                  borderRadius: "10px",
                  border: "none",
                  background: "#74c0fc",
                  color: "#fff",
                  fontWeight: "600",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
                onMouseOver={(e) => (e.target.style.opacity = 0.9)}
                onMouseOut={(e) => (e.target.style.opacity = 1)}
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(faq._id)}
                style={{
                  padding: "8px 18px",
                  borderRadius: "10px",
                  border: "none",
                  background: "#ff6b6b",
                  color: "#fff",
                  fontWeight: "600",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
                onMouseOver={(e) => (e.target.style.opacity = 0.9)}
                onMouseOut={(e) => (e.target.style.opacity = 1)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Faq;
