// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const ContactAdmin = () => {
//   const [contacts, setContacts] = useState([]);
//   const [message, setMessage] = useState("");

//   const API_URL = "http://localhost:3000/api/contact"; // your backend endpoint

//   // Fetch all contacts
//   const fetchContacts = async () => {
//     try {
//       const res = await axios.get(API_URL);
//       if (res.data.success) {
//         setContacts(res.data.contacts);
//       }
//     } catch (err) {
//       console.error(err);
//       setMessage("Error fetching contacts");
//     }
//   };

//   useEffect(() => {
//     fetchContacts();
//   }, []);

//   // Delete contact
//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this contact?")) return;

//     try {
//       const res = await axios.delete(`${API_URL}/delete/${id}`);
//       if (res.data.success) {
//         setMessage("Contact deleted successfully");
//         fetchContacts(); // refresh list
//       } else {
//         setMessage("Failed to delete contact");
//       }
//     } catch (err) {
//       console.error(err);
//       setMessage("Error deleting contact");
//     }
//   };

//   return (
//     <div style={{ maxWidth: "900px", margin: "0 auto", padding: "40px", fontFamily: "Arial" }}>
//       <h1 style={{ textAlign: "center", marginBottom: "30px", color: "#2c3e50" }}>Contact Messages</h1>

//       {/* Message */}
//       {message && (
//         <div style={{ textAlign: "center", marginBottom: "20px", color: "green", fontWeight: "bold" }}>
//           {message}
//         </div>
//       )}

//       {/* Contact Table */}
//       <div style={{ overflowX: "auto" }}>
//         <table style={{ width: "100%", borderCollapse: "collapse" }}>
//           <thead>
//             <tr style={{ background: "#f1f1f1" }}>
//               {/* <th style={{ border: "1px solid #ddd", padding: "10px" }}>#</th> */}
//               <th style={{ border: "1px solid #ddd", padding: "10px" }}>Name</th>
//               <th style={{ border: "1px solid #ddd", padding: "10px" }}>Email</th>
//               <th style={{ border: "1px solid #ddd", padding: "10px" }}>Message</th>
//               <th style={{ border: "1px solid #ddd", padding: "10px" }}>Created At</th>
//               {/* <th style={{ border: "1px solid #ddd", padding: "10px" }}>Actions</th> */}
//             </tr>
//           </thead>
//           <tbody>
//             {contacts.map((contact) => (
//               <tr key={contact._id}>
//                 {/* <td style={{ border: "1px solid #ddd", padding: "10px" }}>{index + 1}</td> */}
//                 <td style={{ border: "1px solid #ddd", padding: "10px" }}>{contact.name}</td>
//                 <td style={{ border: "1px solid #ddd", padding: "10px" }}>{contact.email}</td>
//                 <td style={{ border: "1px solid #ddd", padding: "10px" }}>{contact.message}</td>
//                 <td style={{ border: "1px solid #ddd", padding: "10px" }}>
//                   {new Date(contact.createdAt).toLocaleString()}
//                 </td>
//                 <td style={{ border: "1px solid #ddd", padding: "10px" }}>
//                   <button
//                     onClick={() => handleDelete(contact._id)}
//                     style={{
//                       padding: "6px 12px",
//                       background: "#e74c3c",
//                       color: "#fff",
//                       border: "none",
//                       borderRadius: "4px",
//                       cursor: "pointer",
//                     }}
//                   >
//                     Delete
//                   </button>
//                 </td>
//               </tr>
//             ))}

//             {contacts.length === 0 && (
//               <tr>
//                 <td colSpan={6} style={{ textAlign: "center", padding: "15px" }}>
//                   No contacts found.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default ContactAdmin;

import React, { useEffect, useState } from "react";
import axios from "axios";

const ContactAdmin = () => {
  const [contacts, setContacts] = useState([]);
  const [message, setMessage] = useState("");

  const API_URL = "http://localhost:3000/api/contact"; // your backend endpoint

  // Fetch all contacts
  const fetchContacts = async () => {
    try {
      const res = await axios.get(API_URL);
      if (res.data.success) {
        setContacts(res.data.contacts);
      }
    } catch (err) {
      console.error(err);
      setMessage("Error fetching contacts");
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  // Delete contact
  const handleDelete = async (id) => {
  if (!window.confirm("Are you sure you want to delete this contact?")) return;

  try {
    const res = await axios.delete(`${API_URL}/${id}`);
    if (res.data.success) {
      setMessage("Contact deleted successfully");
      fetchContacts(); // refresh list
    } else {
      setMessage("Failed to delete contact");
    }
  } catch (err) {
    console.error(err);
    setMessage("Error deleting contact");
  }
};


  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "0 auto",
        padding: "40px",
        fontFamily: "Arial, sans-serif",
        background: "#fff",
        borderRadius: "12px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "30px", color: "#34495e" }}>
        Contact Messages
      </h1>

      {message && (
        <div
          style={{
            textAlign: "center",
            marginBottom: "20px",
            color: "green",
            fontWeight: "bold",
          }}
        >
          {message}
        </div>
      )}

      <div style={{ overflowX: "auto" }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "separate",
            borderSpacing: "0 10px",
          }}
        >
          <thead>
            <tr
              style={{
                background: "linear-gradient(90deg, #a1c4fd, #c2e9fb)",
                color: "#2c3e50",
                textAlign: "left",
              }}
            >
              <th style={{ padding: "12px 15px", borderRadius: "8px 8px 0 0" }}>Name</th>
              <th style={{ padding: "12px 15px" }}>Email</th>
              <th style={{ padding: "12px 15px" }}>Message</th>
              <th style={{ padding: "12px 15px" }}>Created At</th>
              <th style={{ padding: "12px 15px" }}>Role</th>
              <th style={{ padding: "12px 15px" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {contacts.map((contact) => (
              <tr
                key={contact._id}
                style={{
                  background: "#f9f9f9",
                  transition: "0.3s",
                  boxShadow: "0 0 0 rgba(0,0,0,0)",
                  borderRadius: "8px",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,0.1)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.boxShadow = "0 0 0 rgba(0,0,0,0)")
                }
              >
                <td style={{ padding: "12px 15px" }}>{contact.name}</td>
                <td style={{ padding: "12px 15px" }}>{contact.email}</td>
                <td style={{ padding: "12px 15px" }}>{contact.message}</td>
                <td style={{ padding: "12px 15px" }}>
                  {new Date(contact.createdAt).toLocaleString()}
                </td>
                <td style={{ padding: "12px 15px" }}>{contact.role}</td>
                <td style={{ padding: "12px 15px" }}>
                  <button
                    onClick={() => handleDelete(contact._id)}
                    style={{
                      padding: "6px 12px",
                      background: "#e74c3c",
                      color: "#fff",
                      border: "none",
                      borderRadius: "6px",
                      cursor: "pointer",
                      transition: "0.3s",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.background = "#c0392b")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.background = "#e74c3c")
                    }
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {contacts.length === 0 && (
              <tr>
                <td colSpan={5} style={{ textAlign: "center", padding: "15px" }}>
                  No contacts found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ContactAdmin;
