// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const Testimonial = () => {
//   const [testimonials, setTestimonials] = useState([]);
//   const [form, setForm] = useState({
//     name: "",
//     role: "",
//     text: "",
//     avatar: ""
//   });

//   const [editId, setEditId] = useState(null);

//   // Fetch testimonials
//   const fetchTestimonials = async () => {
//     const res = await axios.get("http://localhost:3000/api/testimonials");
//     setTestimonials(res.data.testimonials);
//   };

//   useEffect(() => {
//     fetchTestimonials();
//   }, []);

//   // Inputs
//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   // Submit (Create / Update)
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (editId) {
//       await axios.put(
//         `http://localhost:3000/api/testimonials/update/${editId}`,
//         form
//       );
//       alert("Testimonial Updated!");
//     } else {
//       await axios.post("http://localhost:3000/api/testimonials/create", form);
//       alert("Testimonial Added!");
//     }

//     setForm({ name: "", role: "", text: "", avatar: "" });
//     setEditId(null);
//     fetchTestimonials();
//   };

//   // Delete
//   const handleDelete = async (id) => {
//     if (window.confirm("Delete this testimonial?")) {
//       await axios.delete(
//         `http://localhost:3000/api/testimonials/delete/${id}`
//       );
//       alert("Deleted!");
//       fetchTestimonials();
//     }
//   };

//   // Edit
//   const handleEdit = (item) => {
//     setForm({
//       name: item.name,
//       role: item.role,
//       text: item.text,
//       avatar: item.avatar,
//     });
//     setEditId(item._id);
//   };

//   return (
//     <div style={styles.container}>

//       {/* FORM */}
//       <form onSubmit={handleSubmit} style={styles.form}>
//         <h2 style={styles.formTitle}>
//           {editId ? "Update Testimonial" : "Add New Testimonial"}
//         </h2>

//         <input
//           type="text"
//           name="name"
//           placeholder="Full Name"
//           value={form.name}
//           onChange={handleChange}
//           style={styles.input}
//         />

//         <input
//           type="text"
//           name="role"
//           placeholder="Role (e.g. Event Planner)"
//           value={form.role}
//           onChange={handleChange}
//           style={styles.input}
//         />

//         <input
//           type="text"
//           name="avatar"
//           placeholder="Avatar URL"
//           value={form.avatar}
//           onChange={handleChange}
//           style={styles.input}
//         />

//         <textarea
//           name="text"
//           placeholder="Write feedback here..."
//           value={form.text}
//           onChange={handleChange}
//           style={styles.textarea}
//         />

//         <button type="submit" style={styles.submitBtn}>
//           {editId ? "Update" : "Add Testimonial"}
//         </button>
//       </form>

//       {/* LIST */}
//       <div style={styles.grid}>
//         {testimonials.map((item) => (
//           <div key={item._id} style={styles.card}>
//             <img src={item.avatar} alt="avatar" style={styles.avatar} />

//             <h3 style={styles.name}>{item.name}</h3>
//             <p style={styles.role}>{item.role}</p>
//             <p style={styles.text}>{item.text}</p>

//             <div style={styles.buttonGroup}>
//               <button style={styles.editBtn} onClick={() => handleEdit(item)}>Edit</button>
//               <button
//                 style={styles.deleteBtn}
//                 onClick={() => handleDelete(item._id)}
//               >
//                 Delete
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// // ************ STYLES ************
// const styles = {
//   container: {
//     padding: "30px",
//     maxWidth: "1100px",
//     margin: "auto",
//     fontFamily: "Arial",
//   },
//   heading: {
//     textAlign: "center",
//     fontSize: "35px",
//     fontWeight: "bold",
//     marginBottom: "30px",
//     color: "#333",
//   },
//   form: {
//     background: "#fff",
//     padding: "20px",
//     borderRadius: "15px",
//     boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
//     marginBottom: "40px",
//   },
//   formTitle: {
//     fontSize: "22px",
//     fontWeight: "600",
//     marginBottom: "15px",
//   },
//   input: {
//     width: "100%",
//     padding: "12px",
//     margin: "10px 0",
//     borderRadius: "10px",
//     border: "1px solid #ccc",
//     fontSize: "16px",
//   },
//   textarea: {
//     width: "100%",
//     padding: "12px",
//     height: "90px",
//     margin: "10px 0",
//     borderRadius: "10px",
//     border: "1px solid #ccc",
//     fontSize: "16px",
//   },
//   submitBtn: {
//     width: "100%",
//     padding: "12px",
//     background: "#4CAF50",
//     color: "white",
//     fontSize: "18px",
//     border: "none",
//     borderRadius: "10px",
//     cursor: "pointer",
//     marginTop: "10px",
//   },
//   grid: {
//     display: "grid",
//     gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
//     gap: "20px",
//   },
//   card: {
//     background: "#fff",
//     padding: "20px",
//     borderRadius: "15px",
//     boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
//     textAlign: "center",
//     transition: "0.3s",
//   },
//   avatar: {
//     width: "80px",
//     height: "80px",
//     borderRadius: "50%",
//     objectFit: "cover",
//     marginBottom: "10px",
//   },
//   name: {
//     fontSize: "20px",
//     fontWeight: "600",
//   },
//   role: {
//     fontSize: "14px",
//     color: "#666",
//   },
//   text: {
//     fontSize: "15px",
//     margin: "10px 0",
//     color: "#444",
//   },
//   buttonGroup: {
//     marginTop: "10px",
//   },
//   editBtn: {
//     padding: "8px 16px",
//     background: "#2196F3",
//     color: "white",
//     border: "none",
//     borderRadius: "8px",
//     cursor: "pointer",
//     marginRight: "10px",
//   },
//   deleteBtn: {
//     padding: "8px 16px",
//     background: "red",
//     color: "white",
//     border: "none",
//     borderRadius: "8px",
//     cursor: "pointer",
//   },
// };

// export default Testimonial;


import React, { useEffect, useState } from "react";
import axios from "axios";

const Testimonial = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [form, setForm] = useState({
    name: "",
    role: "",
    text: "",
    avatar: "",
  });

  const [editId, setEditId] = useState(null);

  const fetchTestimonials = async () => {
    const res = await axios.get("http://localhost:3000/api/testimonials");
    setTestimonials(res.data.testimonials);
  };

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await axios.put(
        `http://localhost:3000/api/testimonials/update/${editId}`,
        form
      );
      alert("Testimonial Updated!");
    } else {
      await axios.post("http://localhost:3000/api/testimonials/create", form);
      alert("Testimonial Added!");
    }

    setForm({ name: "", role: "", text: "", avatar: "" });
    setEditId(null);
    fetchTestimonials();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this testimonial?")) return;

    await axios.delete(
      `http://localhost:3000/api/testimonials/delete/${id}`
    );
    alert("Deleted!");
    fetchTestimonials();
  };

  const handleEdit = (item) => {
    setForm({
      name: item.name,
      role: item.role,
      text: item.text,
      avatar: item.avatar,
    });
    setEditId(item._id);
  };

  return (
    <div className="ml-64 px-10 py-10 min-h-screen bg-[#F4F8FF]">
      {/* TITLE */}
      <h2 className="text-3xl font-bold text-blue-700 mb-10 text-center">
        Testimonials
      </h2>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="bg-white border border-blue-100 shadow-lg shadow-blue-100/40 rounded-2xl p-8 mb-12 max-w-2xl mx-auto"
      >
        <h3 className="text-xl font-semibold text-blue-700 mb-5">
          {editId ? "Update Testimonial" : "Add New Testimonial"}
        </h3>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          className="w-full p-3 mb-4 border border-blue-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-300"
        />

        <input
          type="text"
          name="role"
          placeholder="Role (e.g. Organizer)"
          value={form.role}
          onChange={handleChange}
          className="w-full p-3 mb-4 border border-blue-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-300"
        />

        <input
          type="text"
          name="avatar"
          placeholder="Avatar Image URL"
          value={form.avatar}
          onChange={handleChange}
          className="w-full p-3 mb-4 border border-blue-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-300"
        />

        <textarea
          name="text"
          placeholder="Write testimonial..."
          value={form.text}
          onChange={handleChange}
          className="w-full p-3 h-28 mb-4 border border-blue-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-300"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold shadow-md"
        >
          {editId ? "Update Testimonial" : "Add Testimonial"}
        </button>
      </form>

      {/* LIST */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-7">
        {testimonials.map((item) => (
          <div
            key={item._id}
            className="bg-white border border-blue-100 rounded-2xl p-6 shadow-md shadow-blue-100/50 hover:shadow-lg transition"
          >
            <img
              src={item.avatar}
              className="w-20 h-20 rounded-full mx-auto mb-3 object-cover border-2 border-blue-200"
            />

            <h3 className="text-xl font-bold text-gray-800 text-center">
              {item.name}
            </h3>

            <p className="text-blue-600 text-sm text-center">{item.role}</p>

            <p className="text-gray-600 mt-3 text-center">{item.text}</p>

            <div className="flex justify-center gap-3 mt-5">
              <button
                className="px-4 py-2 bg-blue-100 text-blue-700 rounded-xl hover:bg-blue-200"
                onClick={() => handleEdit(item)}
              >
                Edit
              </button>

              <button
                className="px-4 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600"
                onClick={() => handleDelete(item._id)}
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

export default Testimonial;
