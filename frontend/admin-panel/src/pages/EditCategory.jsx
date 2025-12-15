import React, { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate, useParams } from "react-router-dom";

export default function EditCategory() {
  const { id } = useParams();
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

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const res = await API.get(`/api/category/${id}`);
        setFormData({
          ...res.data,
          speakers: res.data.speakers || [],
        });
      } catch (err) {
        console.error(err);
        alert("Failed to fetch category");
      }
    };
    fetchCategory();
  }, [id]);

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
      await API.put(`/api/category/${id}`, formData);
      alert("Category updated successfully!");
      navigate("/categories");
    } catch (err) {
      console.error(err);
      alert("Failed to update category");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h2>Edit Category</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="title" placeholder="Title" value={formData.title} onChange={handleChange} required />
        <input type="text" name="subtitle" placeholder="Subtitle" value={formData.subtitle} onChange={handleChange} required />
        <input type="text" name="image" placeholder="Image URL" value={formData.image} onChange={handleChange} />
        {formData.image && <img src={formData.image} alt="Preview" style={{ width: "100%", maxHeight: "150px", objectFit: "cover", margin: "10px 0" }} />}
        <input type="text" name="description" placeholder="Description" value={formData.description} onChange={handleChange} />
        <input type="text" name="venue" placeholder="Venue" value={formData.venue} onChange={handleChange} />
        <input type="text" name="date" placeholder="Date" value={formData.date} onChange={handleChange} />
        <input type="text" name="speakers" placeholder="Speakers (comma separated)" value={formData.speakers.join(",")} onChange={handleChange} />
        <button type="submit" disabled={loading}>{loading ? "Updating..." : "Update Category"}</button>
      </form>
    </div>
  );
}
