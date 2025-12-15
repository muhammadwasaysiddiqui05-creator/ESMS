

// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const BoothBooking = () => {
//   const [booths, setBooths] = useState([]);
//   const [selectedDate, setSelectedDate] = useState("");
//   const [message, setMessage] = useState("");
//   const [messageType, setMessageType] = useState("success");

//   const [formData, setFormData] = useState({
//     boothNumber: "",
//     name: "",
//     size: "3x3",
//     amount: 0,
//     elements: [],
//   });

//   const [editingId, setEditingId] = useState(null);
//   const API_URL = "http://localhost:3000/api/booths";

//   // PRICE RULES
//   const SIZE_PRICES = { "3x3": 5000, "4x4": 8000, "6x6": 12000 };
//   const ELEMENT_PRICES = { table: 500, chair: 200, shelf: 700, screen: 1500, banner: 300 };

//   // AUTO AMOUNT CALCULATION
//   const calculateAmount = (data = formData) => {
//     let total = SIZE_PRICES[data.size] || 0;
//     data.elements.forEach((el) => {
//       total += ELEMENT_PRICES[el.type] * el.count;
//     });
//     return total;
//   };

//   useEffect(() => {
//     setFormData((prev) => ({ ...prev, amount: calculateAmount(prev) }));
//   }, [formData.size, formData.elements]);

//   // Fetch booths
//   const fetchBooths = async () => {
//     const res = await axios.get(API_URL);
//     if (res.data.success) setBooths(res.data.booths);
//   };

//   useEffect(() => { fetchBooths(); }, []);

//   // Add / Update
//   const handleSubmit = async () => {
//     if (!editingId && booths.some(b => b.boothNumber === formData.boothNumber)) {
//       setMessageType("error");
//       setMessage(`Booth number ${formData.boothNumber} is already taken!`);
//       return;
//     }

//     try {
//       const body = { 
//         ...formData, 
//         bookedDates: selectedDate ? [new Date(selectedDate)] : [] 
//       };
//       let res;
//       if (editingId) {
//         res = await axios.put(`${API_URL}/update/${editingId}`, body);
//       } else {
//         res = await axios.post(`${API_URL}/create`, body);
//       }

//       if (res.data.success) {
//         setMessageType("success");
//         setMessage(editingId ? "Booth Updated!" : "Booth Added!");
//         fetchBooths();
//         setEditingId(null);
//         setFormData({ boothNumber: "", name: "", size: "3x3", amount: 0, elements: [] });
//         setSelectedDate("");
//       }
//     } catch (err) {
//       setMessageType("error");
//       setMessage("Operation failed");
//     }
//   };

//   const handleEdit = (booth) => {
//     setEditingId(booth._id);
//     setFormData(booth);
//     if (booth.bookedDates && booth.bookedDates.length > 0) {
//       setSelectedDate(new Date(booth.bookedDates[0]).toISOString().slice(0, 10));
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Delete booth?")) return;
//     await axios.delete(`${API_URL}/delete/${id}`);
//     fetchBooths();
//   };

//   const addElement = () => {
//     setFormData((prev) => ({
//       ...prev,
//       elements: [...prev.elements, { type: "table", count: 1 }],
//     }));
//   };

//   const updateElement = (index, key, value) => {
//     let cloned = [...formData.elements];
//     cloned[index][key] = key === "count" ? Number(value) : value;
//     setFormData((prev) => ({ ...prev, elements: cloned }));
//   };

//   return (
//     <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "30px", background: "#f0f6ff", minHeight: "100vh", fontFamily: "Arial, sans-serif" }}>
      
//       {/* HEADER */}
//       <h1 style={{
//         textAlign: "center",
//         marginBottom: "30px",
//         padding: "20px",
//         background: "#74c0fc",
//         color: "white",
//         borderRadius: "12px",
//         fontSize: "32px",
//         boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
//       }}>
//         Expo Booth Management & Booking
//       </h1>

//       {/* MESSAGE */}
//       {message && (
//         <p style={{
//           textAlign: "center",
//           padding: "10px",
//           borderRadius: "8px",
//           fontWeight: "600",
//           background: messageType === "success" ? "#daf5ff" : "#ffd2d2",
//           color: messageType === "success" ? "#0275d8" : "#c62828",
//           marginBottom: "20px"
//         }}>
//           {message}
//         </p>
//       )}

//       {/* FORM */}
//       <div style={{
//         background: "#fff",
//         padding: "22px",
//         borderRadius: "14px",
//         boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
//         marginBottom: "30px"
//       }}>
//         <h2 style={{ marginBottom: "15px", color: "#1d3557" }}>
//           {editingId ? "Edit Booth" : "Add New Booth"}
//         </h2>

//         <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginBottom: "15px" }}>
//           <input
//             placeholder="Booth Number"
//             value={formData.boothNumber}
//             onChange={(e) => setFormData({ ...formData, boothNumber: e.target.value })}
//             style={{ flex: 1, padding: "12px", borderRadius: "10px", border: "1px solid #d0e4ff", background: "#f0f6ff" }}
//           />
//           <input
//             placeholder="Event Name"
//             value={formData.name}
//             onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//             style={{ flex: 1, padding: "12px", borderRadius: "10px", border: "1px solid #d0e4ff", background: "#f0f6ff" }}
//           />
//           <select
//             value={formData.size}
//             onChange={(e) => setFormData({ ...formData, size: e.target.value })}
//             style={{ flex: 1, padding: "12px", borderRadius: "10px", border: "1px solid #d0e4ff", background: "#f0f6ff" }}
//           >
//             <option value="3x3">3x3</option>
//             <option value="4x4">4x4</option>
//             <option value="6x6">6x6</option>
//           </select>
//         </div>

//         <input
//           type="date"
//           value={selectedDate}
//           onChange={(e) => setSelectedDate(e.target.value)}
//           style={{ marginBottom: "15px", padding: "12px", width: "100%", borderRadius: "10px", border: "1px solid #d0e4ff", background: "#f0f6ff" }}
//         />

//         <h3 style={{ marginBottom: "10px", color: "#1d3557" }}>Booth Items</h3>
//         {formData.elements.map((el, i) => (
//           <div key={i} style={{
//             padding: "10px",
//             marginBottom: "10px",
//             border: "1px solid #d0e4ff",
//             borderRadius: "10px",
//             display: "flex",
//             gap: "10px",
//             alignItems: "center",
//             background: "#f9fcff"
//           }}>
//             <select
//               value={el.type}
//               onChange={(e) => updateElement(i, "type", e.target.value)}
//               style={{ width: "180px", padding: "6px", borderRadius: "8px", border: "1px solid #d0e4ff", background: "#f0f6ff" }}
//             >
//               <option value="table">Table</option>
//               <option value="chair">Chair</option>
//               <option value="shelf">Shelf</option>
//               <option value="screen">Screen</option>
//               <option value="banner">Banner</option>
//             </select>

//             <input
//               type="number"
//               min="1"
//               value={el.count}
//               onChange={(e) => updateElement(i, "count", e.target.value)}
//               style={{ width: "100px", padding: "6px", borderRadius: "8px", border: "1px solid #d0e4ff", background: "#f0f6ff" }}
//             />
//           </div>
//         ))}

//         <button onClick={addElement}
//           style={{
//             padding: "10px 20px",
//             marginTop: "10px",
//             background: "#74c0fc",
//             color: "white",
//             borderRadius: "10px",
//             fontWeight: "600",
//             cursor: "pointer"
//           }}>
//           + Add Item
//         </button>

//         <h2 style={{ marginTop: "20px", color: "#1d3557" }}>
//           Total Amount: <span style={{ color: "#27ae60" }}>PKR {formData.amount}</span>
//         </h2>

//         <button onClick={handleSubmit}
//           style={{
//             marginTop: "15px",
//             padding: "12px 25px",
//             background: editingId ? "#f1c40f" : "#27ae60",
//             color: "white",
//             borderRadius: "10px",
//             fontSize: "16px",
//             fontWeight: "600",
//             cursor: "pointer"
//           }}>
//           {editingId ? "Update Booth" : "Add Booth"}
//         </button>
//       </div>

//       {/* SHOW BOOTHS */}
//       <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "center" }}>
//         {booths.map((booth) => (
//           <div key={booth._id} style={{
//             width: "260px",
//             background: "#fff",
//             padding: "18px",
//             borderRadius: "14px",
//             border: "1px solid #d0e4ff",
//             boxShadow: "0 6px 15px rgba(0,0,0,0.05)"
//           }}>
//             <h2 style={{ color: "#1d3557" }}>{booth.name}</h2>
//             <p><b>Booth:</b> {booth.boothNumber}</p>
//             <p><b>Size:</b> {booth.size}</p>
//             <p><b>Amount:</b> PKR {booth.amount}</p>
//             {/* <p><b>Status:</b> {booth.status}</p> */}
//             <p><b>Items:</b> {booth.elements.map(e => `${e.type} (${e.count})`).join(", ")}</p>
//             <p><b>Booked Date:</b> {booth.bookedDates && booth.bookedDates.length > 0 ? new Date(booth.bookedDates[0]).toLocaleDateString() : "-"}</p>

//             <button
//               onClick={() => handleEdit(booth)}
//               style={{
//                 width: "100%",
//                 marginTop: "10px",
//                 padding: "10px",
//                 background: "#74c0fc",
//                 color: "white",
//                 borderRadius: "10px",
//                 cursor: "pointer",
//                 fontWeight: "600"
//               }}>
//               Edit
//             </button>

//             <button
//               onClick={() => handleDelete(booth._id)}
//               style={{
//                 width: "100%",
//                 marginTop: "8px",
//                 padding: "10px",
//                 background: "#ff6b6b",
//                 color: "white",
//                 borderRadius: "10px",
//                 cursor: "pointer",
//                 fontWeight: "600"
//               }}>
//               Delete
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default BoothBooking;













import React, { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:3000/api/booths";
const token = localStorage.getItem("token");

const BoothBooking = () => {
  const [booths, setBooths] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [selectedDate, setSelectedDate] = useState("");

  const [formData, setFormData] = useState({
    boothNumber: "",
    name: "",
    size: "3x3",
    elements: [],
    amount: 0,
  });

  /* ================= PRICE RULES ================= */
  const SIZE_PRICES = { "3x3": 5000, "4x4": 8000, "6x6": 12000 };
  const ELEMENT_PRICES = {
    table: 500,
    chair: 200,
    shelf: 700,
    screen: 1500,
    banner: 300,
  };

  const calculateAmount = (data) => {
    let total = SIZE_PRICES[data.size];
    data.elements.forEach(
      (e) => (total += ELEMENT_PRICES[e.type] * e.count)
    );
    return total;
  };

  /* ================= FETCH ================= */
  const fetchBooths = async () => {
    const res = await axios.get(API_URL, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setBooths(res.data.booths || []);
  };

  useEffect(() => {
    fetchBooths();
  }, []);

  useEffect(() => {
    setFormData((p) => ({ ...p, amount: calculateAmount(p) }));
  }, [formData.size, formData.elements]);

  /* ================= CREATE / UPDATE ================= */
  const handleSubmit = async () => {
    try {
      const body = {
        boothNumber: formData.boothNumber,
        name: formData.name,
        size: formData.size,
        elements: formData.elements,
        amount: formData.amount,
      };

      if (editingId) {
        await axios.put(`${API_URL}/update/${editingId}`, body, {
          headers: { Authorization: `Bearer ${token}` },
        });
      } else {
        await axios.post(`${API_URL}/create`, body, {
          headers: { Authorization: `Bearer ${token}` },
        });
      }

      resetForm();
      fetchBooths();
    } catch (err) {
      alert(err.response?.data?.message || "Operation failed");
    }
  };

  /* ================= EDIT ================= */
  const handleEdit = (booth) => {
    setEditingId(booth._id);
    setFormData({
      boothNumber: booth.boothNumber,
      name: booth.name,
      size: booth.size,
      elements: booth.elements,
      amount: booth.amount,
    });
  };

  /* ================= DELETE ================= */
  const handleDelete = async (id) => {
    if (!window.confirm("Delete booth?")) return;
    await axios.delete(`${API_URL}/delete/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchBooths();
  };

  /* ================= BOOK BOOTH ================= */
  const bookBooth = async (boothId) => {
    if (!selectedDate) return alert("Select booking date");

    await axios.post(
      `${API_URL}/book`,
      { boothId, date: selectedDate },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    setSelectedDate("");
    fetchBooths();
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({ boothNumber: "", name: "", size: "3x3", elements: [], amount: 0 });
  };

  /* ================= ELEMENTS ================= */
  const addElement = () =>
    setFormData((p) => ({
      ...p,
      elements: [...p.elements, { type: "table", count: 1 }],
    }));

  const updateElement = (i, key, val) => {
    const els = [...formData.elements];
    els[i][key] = key === "count" ? Number(val) : val;
    setFormData({ ...formData, elements: els });
  };

  /* ================= UI ================= */
  return (
    <div style={{ padding: 30 }}>
      <h1>Booth Management (Admin)</h1>

      {/* FORM */}
      <input
        placeholder="Booth Number"
        value={formData.boothNumber}
        onChange={(e) => setFormData({ ...formData, boothNumber: e.target.value })}
      />
      <input
        placeholder="Booth Name"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
      />
      <select
        value={formData.size}
        onChange={(e) => setFormData({ ...formData, size: e.target.value })}
      >
        <option value="3x3">3x3</option>
        <option value="4x4">4x4</option>
        <option value="6x6">6x6</option>
      </select>

      <button onClick={addElement}>+ Add Item</button>

      {formData.elements.map((e, i) => (
        <div key={i}>
          <select
            value={e.type}
            onChange={(x) => updateElement(i, "type", x.target.value)}
          >
            {Object.keys(ELEMENT_PRICES).map((k) => (
              <option key={k}>{k}</option>
            ))}
          </select>
          <input
            type="number"
            value={e.count}
            onChange={(x) => updateElement(i, "count", x.target.value)}
          />
        </div>
      ))}

      <h3>Total: PKR {formData.amount}</h3>

      <button onClick={handleSubmit}>
        {editingId ? "Update Booth" : "Create Booth"}
      </button>

      <hr />

      {/* LIST */}
      {booths.map((b) => (
        <div key={b._id} style={{ border: "1px solid #ccc", margin: 10, padding: 10 }}>
          <h3>{b.name}</h3>
          <p>Booth #{b.boothNumber} | {b.size}</p>
          <p>Status: {b.status}</p>

          <input type="date" onChange={(e) => setSelectedDate(e.target.value)} />
          <button onClick={() => bookBooth(b._id)}>Book</button>

          <button onClick={() => handleEdit(b)}>Edit</button>
          <button onClick={() => handleDelete(b._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default BoothBooking;
