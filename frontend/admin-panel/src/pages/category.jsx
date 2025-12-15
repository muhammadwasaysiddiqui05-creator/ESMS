// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const Category = () => {
//   const [categories, setCategories] = useState([]);
//   const [formData, setFormData] = useState({
//     title: "",
//     subtitle: "",
//     image: "",
//     description: "",
//     venue: "",
//     date: "",
//     speakers: "",
//   });

//   const [editingId, setEditingId] = useState(null);

//   // ------------ GET ALL CATEGORIES -------------
//   const fetchCategories = async () => {
//     try {
//       const res = await axios.get("http://localhost:3000/api/category");
//       setCategories(res.data.categories || []);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   useEffect(() => {
//     fetchCategories();
//   }, []);

//   // ------------ HANDLE FORM CHANGE -------------
//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   // ------------ ADD OR UPDATE CATEGORY -------------
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const payload = {
//         ...formData,
//         speakers: formData.speakers.split(",").map((s) => s.trim()),
//       };

//       if (editingId) {
//         await axios.put(
//           `http://localhost:3000/api/category/update/${editingId}`,
//           payload
//         );
//         alert("Category Updated Successfully");
//       } else {
//         await axios.post("http://localhost:3000/api/category/create", payload);
//         alert("Category Added Successfully");
//       }

//       setFormData({
//         title: "",
//         subtitle: "",
//         image: "",
//         description: "",
//         venue: "",
//         date: "",
//         speakers: "",
//       });
//       setEditingId(null);
//       fetchCategories();
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   // ------------ DELETE CATEGORY -------------
//   const deleteCategory = async (id) => {
//     if (!window.confirm("Are you sure you want to delete?")) return;

//     try {
//       await axios.delete(
//         `http://localhost:3000/api/category/delete/${id}`
//       );
//       alert("Category deleted");
//       fetchCategories();
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   // ------------ SET FORM FOR EDITING -------------
//   const editCategory = (cat) => {
//     setEditingId(cat._id);
//     setFormData({
//       title: cat.title,
//       subtitle: cat.subtitle,
//       image: cat.image,
//       description: cat.description,
//       venue: cat.venue,
//       date: cat.date,
//       speakers: cat.speakers.join(", "),
//     });
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h1>Category Management</h1>

//       {/* --------------------- FORM ----------------------- */}
//       <form onSubmit={handleSubmit} style={{
//         display: "grid",
//         gridTemplateColumns: "1fr 1fr",
//         gap: "10px",
//         marginBottom: "30px"
//       }}>
//         <input
//           type="text"
//           name="title"
//           placeholder="Title"
//           value={formData.title}
//           onChange={handleChange}
//         />
//         <input
//           type="text"
//           name="subtitle"
//           placeholder="Subtitle"
//           value={formData.subtitle}
//           onChange={handleChange}
//         />
//         <input
//           type="text"
//           name="image"
//           placeholder="Image URL"
//           value={formData.image}
//           onChange={handleChange}
//         />
//         <input
//           type="text"
//           name="venue"
//           placeholder="Venue"
//           value={formData.venue}
//           onChange={handleChange}
//         />
//         <input
//           type="date"
//           name="date"
//           value={formData.date}
//           onChange={handleChange}
//         />
//         <textarea
//           name="description"
//           placeholder="Description"
//           value={formData.description}
//           onChange={handleChange}
//         ></textarea>
//         <input
//           type="text"
//           name="speakers"
//           placeholder="Speakers (comma separated)"
//           value={formData.speakers}
//           onChange={handleChange}
//         />

//         <button
//           type="submit"
//           style={{ gridColumn: "1 / 3", padding: "10px", background: "#333", color: "#fff" }}
//         >
//           {editingId ? "Update Category" : "Add Category"}
//         </button>
//       </form>

//       {/* --------------------- TABLE ----------------------- */}
//       <table border="1" cellPadding="10" width="100%">
//         <thead>
//           <tr>
//             <th>Title</th>
//             <th>Subtitle</th>
//             <th>Venue</th>
//             <th>Date</th>
//             <th>Speakers</th>
//             <th>Actions</th>
//           </tr>
//         </thead>

//         <tbody>
//           {categories.map((cat) => (
//             <tr key={cat._id}>
//               <td>{cat.title}</td>
//               <td>{cat.subtitle}</td>
//               <td>{cat.venue}</td>
//               <td>{cat.date}</td>
//               <td>{cat.speakers.join(", ")}</td>
//               <td>
//                 <button onClick={() => editCategory(cat)}>Edit</button>
//                 <button
//                   onClick={() => deleteCategory(cat._id)}
//                   style={{ marginLeft: "10px", color: "red" }}
//                 >
//                   Delete
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>

//       </table>
//     </div>
//   );
// };

// export default Category;


import React, { useEffect, useState } from "react";
import axios from "axios";

const Category = () => {
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    subtitle: "",
    image: "",
    description: "",
    venue: "",
    date: "",
    speakers: "",
  });

  const [editingId, setEditingId] = useState(null);

  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/category/all");
      setCategories(res.data.categories || []);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        speakers: formData.speakers.split(",").map((s) => s.trim()),
      };

      if (editingId) {
        await axios.put(
          `http://localhost:3000/api/category/update/${editingId}`,
          payload
        );
        alert("Category Updated Successfully");
      } else {
        await axios.post("http://localhost:3000/api/category/create", payload);
        alert("Category Added Successfully");
      }

      setFormData({
        title: "",
        subtitle: "",
        image: "",
        description: "",
        venue: "",
        date: "",
        speakers: "",
      });
      setEditingId(null);
      fetchCategories();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteCategory = async (id) => {
    if (!window.confirm("Are you sure you want to delete?")) return;
    try {
      await axios.delete(`http://localhost:3000/api/category/delete/${id}`);
      alert("Category deleted");
      fetchCategories();
    } catch (error) {
      console.log(error);
    }
  };

  const editCategory = (cat) => {
    setEditingId(cat._id);
    setFormData({
      title: cat.title,
      subtitle: cat.subtitle,
      image: cat.image,
      description: cat.description,
      venue: cat.venue,
      date: cat.date,
      speakers: cat.speakers.join(", "),
    });
  };

  return (
    <div
      style={{
        padding: "30px",
        maxWidth: "1000px",
        margin: "0 auto",
        fontFamily: "Arial, sans-serif",
        background: "#fff",
        borderRadius: "12px",
        boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "30px",
          color: "#34495e",
          fontSize: "28px",
          fontWeight: "600",
        }}
      >
        Category Management
      </h1>

      {/* --------------------- FORM ----------------------- */}
      <form
        onSubmit={handleSubmit}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "15px",
          marginBottom: "30px",
        }}
      >
        {["title", "subtitle", "image", "venue", "date"].map((field) => (
          <input
            key={field}
            type={field === "date" ? "date" : "text"}
            name={field}
            placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
            value={formData[field]}
            onChange={handleChange}
            style={{
              padding: "12px",
              borderRadius: "10px",
              border: "1px solid #cbd5e0",
              outline: "none",
              boxShadow: "inset 0 1px 3px rgba(0,0,0,0.05)",
              transition: "all 0.3s ease",
              fontSize: "14px",
            }}
          />
        ))}

        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          style={{
            padding: "12px",
            borderRadius: "10px",
            border: "1px solid #cbd5e0",
            outline: "none",
            gridColumn: "1 / -1",
            boxShadow: "inset 0 1px 3px rgba(0,0,0,0.05)",
            transition: "all 0.3s ease",
            fontSize: "14px",
            resize: "vertical",
            minHeight: "70px",
          }}
        />

        <input
          type="text"
          name="speakers"
          placeholder="Speakers (comma separated)"
          value={formData.speakers}
          onChange={handleChange}
          style={{
            padding: "12px",
            borderRadius: "10px",
            border: "1px solid #cbd5e0",
            outline: "none",
            gridColumn: "1 / -1",
            boxShadow: "inset 0 1px 3px rgba(0,0,0,0.05)",
            transition: "all 0.3s ease",
            fontSize: "14px",
          }}
        />

        <button
          type="submit"
          style={{
            gridColumn: "1 / -1",
            padding: "14px",
            background: "linear-gradient(90deg, #a1c4fd, #c2e9fb)",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            color: "#34495e",
            fontWeight: "600",
            fontSize: "16px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,0.2)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)")
          }
        >
          {editingId ? "Update Category" : "Add Category"}
        </button>
      </form>

      {/* --------------------- TABLE ----------------------- */}
      <div style={{ overflowX: "auto" }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "separate",
            borderSpacing: "0 12px",
          }}
        >
          <thead>
            <tr
              style={{
                background: "linear-gradient(90deg, #a1c4fd, #c2e9fb)",
                color: "#34495e",
                textAlign: "left",
              }}
            >
              {["Title", "Subtitle", "Venue", "Date", "Speakers", "Actions"].map(
                (th) => (
                  <th
                    key={th}
                    style={{
                      padding: "12px",
                      borderRadius: "8px 8px 0 0",
                      fontWeight: "600",
                    }}
                  >
                    {th}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {categories.map((cat) => (
              <tr
                key={cat._id}
                style={{
                  background: "#f9f9f9",
                  transition: "all 0.3s ease",
                  boxShadow: "0 0 0 rgba(0,0,0,0)",
                  borderRadius: "10px",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.08)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.boxShadow = "0 0 0 rgba(0,0,0,0)")
                }
              >
                <td style={{ padding: "12px" }}>{cat.title}</td>
                <td style={{ padding: "12px" }}>{cat.subtitle}</td>
                <td style={{ padding: "12px" }}>{cat.venue}</td>
                <td style={{ padding: "12px" }}>{cat.date}</td>
                <td style={{ padding: "12px" }}>{cat.speakers.join(", ")}</td>
                <td style={{ padding: "12px", display: "flex", gap: "8px" }}>
                  <button
                    onClick={() => editCategory(cat)}
                    style={{
                      flex: "1",
                      padding: "8px 0",
                      borderRadius: "8px",
                      border: "none",
                      cursor: "pointer",
                      background: "#a1c4fd",
                      color: "#34495e",
                      fontWeight: "600",
                      fontSize: "14px",
                      boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.2)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.boxShadow = "0 2px 6px rgba(0,0,0,0.1)")
                    }
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteCategory(cat._id)}
                    style={{
                      flex: "1",
                      padding: "8px 0",
                      borderRadius: "8px",
                      border: "none",
                      cursor: "pointer",
                      background: "#ff6b6b",
                      color: "#fff",
                      fontWeight: "600",
                      fontSize: "14px",
                      boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "#e74c3c")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "#ff6b6b")}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Category;
