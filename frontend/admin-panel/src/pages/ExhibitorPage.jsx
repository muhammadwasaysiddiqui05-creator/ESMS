


import React, { useState, useEffect } from "react";
// import axios from "axios";
import API from "../services/api";

const ExhibitorPage = () => {
  const [exhibitors, setExhibitors] = useState([]);
  const [newExhibitor, setNewExhibitor] = useState({
    company: "",
    contact: "",
    email: "",
    booth: "",
    products: "",
  });

  // Fetch exhibitors from backend API
  useEffect(() => {
    const fetchExhibitors = async () => {
      try {
        const res = await API.get("/exhibitors/get");

        // Safe extract from 'exhibitors' in response
        const list = Array.isArray(res.data.exhibitors) ? res.data.exhibitors : [];

        const formatted = list.map((exhibitor) => ({
          company: exhibitor.company,
          contact: exhibitor.contact,
          email: exhibitor.email,
          booth: exhibitor.booth,
          products: exhibitor.products,
        }));

        setExhibitors(formatted);
      } catch (err) {
        console.error("Error fetching exhibitors", err);
      }
    };

    fetchExhibitors();
  }, []);

  const handleAddExhibitor = async () => {
    if (!newExhibitor.company || !newExhibitor.contact) return;

    const newEntry = {
      company: newExhibitor.company,
      contact: newExhibitor.contact,
      email: newExhibitor.email,
      booth: newExhibitor.booth,
      products: newExhibitor.products.split(",").map((p) => p.trim()),
    };

    try {
      const response = await API.post("/exhibitors/add", newEntry);
      setExhibitors([...exhibitors, response.data.exhibitor]);
      setNewExhibitor({ company: "", contact: "", email: "", booth: "", products: "" });
    } catch (error) {
      console.error("Error adding exhibitor", error);
    }
  };

  const handleDeleteExhibitor = async (id) => {
    try {
      await API.delete(`/exhibitors/${id}`);
      setExhibitors(exhibitors.filter((ex) => ex._id !== id)); // Adjusted to use _id if MongoDB
    } catch (error) {
      console.error("Error deleting exhibitor", error);
    }
  };

  return (
    <div className="p-8 min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Exhibitor Management</h1>

      {/* Add New Exhibitor */}
      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <h2 className="text-xl font-semibold mb-4">Add New Exhibitor</h2>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <input
            type="text"
            placeholder="Company Name"
            value={newExhibitor.company}
            onChange={(e) => setNewExhibitor({ ...newExhibitor, company: e.target.value })}
            className="px-4 py-2 border rounded-lg"
          />
          <input
            type="text"
            placeholder="Contact Person"
            value={newExhibitor.contact}
            onChange={(e) => setNewExhibitor({ ...newExhibitor, contact: e.target.value })}
            className="px-4 py-2 border rounded-lg"
          />
          <input
            type="email"
            placeholder="Email"
            value={newExhibitor.email}
            onChange={(e) => setNewExhibitor({ ...newExhibitor, email: e.target.value })}
            className="px-4 py-2 border rounded-lg"
          />
          <input
            type="text"
            placeholder="Booth"
            value={newExhibitor.booth}
            onChange={(e) => setNewExhibitor({ ...newExhibitor, booth: e.target.value })}
            className="px-4 py-2 border rounded-lg"
          />
          <input
            type="text"
            placeholder="Products (comma separated)"
            value={newExhibitor.products}
            onChange={(e) => setNewExhibitor({ ...newExhibitor, products: e.target.value })}
            className="px-4 py-2 border rounded-lg"
          />
        </div>
        <button
          onClick={handleAddExhibitor}
          className="mt-4 px-4 py-2 bg-purple-600 text-white rounded-lg"
        >
          Add Exhibitor
        </button>
      </div>

      {/* Exhibitors Table */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4">Exhibitor List</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto border-collapse">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 text-left text-gray-600">Company</th>
                <th className="px-4 py-2 text-left text-gray-600">Contact</th>
                <th className="px-4 py-2 text-left text-gray-600">Email</th>
                <th className="px-4 py-2 text-left text-gray-600">Booth</th>
                <th className="px-4 py-2 text-left text-gray-600">Products</th>
                <th className="px-4 py-2 text-left text-gray-600">Action</th>
              </tr>
            </thead>
            <tbody>
              {exhibitors.length > 0 ? (
                exhibitors.map((ex) => (
                  <tr key={ex._id} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-2">{ex.company}</td>
                    <td className="px-4 py-2">{ex.contact}</td>
                    <td className="px-4 py-2">{ex.email}</td>
                    <td className="px-4 py-2">{ex.booth}</td>
                    <td className="px-4 py-2">
                      {ex.products.length > 0 ? (
                        <ul className="list-disc ml-4">
                          {ex.products.map((p, idx) => (
                            <li key={idx}>{p}</li>
                          ))}
                        </ul>
                      ) : (
                        <span className="text-gray-500">No products</span>
                      )}
                    </td>
                    <td className="px-4 py-2">
                      <button
                        onClick={() => handleDeleteExhibitor(ex._id)} // Corrected for MongoDB _id
                        className="px-2 py-1 bg-red-600 text-white rounded-lg text-xs"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-4">No exhibitors found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ExhibitorPage;
