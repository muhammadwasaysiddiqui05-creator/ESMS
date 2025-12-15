import React, { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function AddCategory() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    subtitle: "",
    image: "",
    description: "",
    venue: "",
    date: "",
    speakers: [],
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "speakers") {
      setFormData({ ...formData, speakers: value.split(",") });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await API.post("/api/category/create", formData);
      alert("Category added successfully!");
      navigate("/categories");
    } catch (err) {
      console.error(err);
      alert("Failed to add category");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h2>Add Category</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="title" placeholder="Title" value={formData.title} onChange={handleChange} required />
        <input type="text" name="subtitle" placeholder="Subtitle" value={formData.subtitle} onChange={handleChange} required />
        <input type="text" name="image" placeholder="Image URL" value={formData.image} onChange={handleChange} />
        <input type="text" name="description" placeholder="Description" value={formData.description} onChange={handleChange} />
        <input type="text" name="venue" placeholder="Venue" value={formData.venue} onChange={handleChange} />
        <input type="text" name="date" placeholder="Date" value={formData.date} onChange={handleChange} />
        <input type="text" name="speakers" placeholder="Speakers (comma separated)" value={formData.speakers.join(",")} onChange={handleChange} />
        <button type="submit" disabled={loading}>{loading ? "Adding..." : "Add Category"}</button>
      </form>
    </div>
  );
}
