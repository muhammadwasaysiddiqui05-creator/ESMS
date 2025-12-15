// import React, { useState } from "react";

// // Temporary Mock Support Data (Replace with API later)
// const mockMessages = [
//   {
//     id: 1,
//     name: "John Doe",
//     email: "john@example.com",
//     subject: "Booth Allocation Issue",
//     message: "I cannot select my booth. Please assist.",
//     status: "open",
//     date: "2025-02-15",
//   },
//   {
//     id: 2,
//     name: "Sarah Smith",
//     email: "sarah@exhibit.com",
//     subject: "Need invoice",
//     message: "Please send my exhibitor invoice.",
//     status: "pending",
//     date: "2025-02-13",
//   },
//   {
//     id: 3,
//     name: "Mike Johnson",
//     email: "mike@events.com",
//     subject: "Account not accessible",
//     message: "I am unable to log in after password reset.",
//     status: "resolved",
//     date: "2025-02-10",
//   },
// ];

// const Messages = () => {
//   const [messages, setMessages] = useState(mockMessages);
//   const [selectedMessage, setSelectedMessage] = useState(null);
//   const [filter, setFilter] = useState("all");
//   const [reply, setReply] = useState("");

//   // Filter Messages
//   const filteredMessages =
//     filter === "all"
//       ? messages
//       : messages.filter((msg) => msg.status === filter);

//   // Update Status (Resolve ticket)
//   const updateStatus = (id, newStatus) => {
//     setMessages(
//       messages.map((msg) =>
//         msg.id === id ? { ...msg, status: newStatus } : msg
//       )
//     );
//   };

//   // Send Reply (Mock)
//   const sendReply = () => {
//     alert(`Reply sent:\n${reply}`);
//     setReply("");
//   };

//   return (
//     <div className="p-8 w-full">
//       <h1 className="text-3xl font-bold mb-6 text-gray-800">Support Messages</h1>

//       {/* Filters */}
//       <div className="flex items-center gap-4 mb-6">
//         {["all", "open", "pending", "resolved"].map((f) => (
//           <button
//             key={f}
//             onClick={() => setFilter(f)}
//             className={`px-4 py-2 rounded-lg text-sm font-medium border
//               ${
//                 filter === f
//                   ? "bg-purple-600 text-white"
//                   : "bg-white text-gray-700 border-gray-300"
//               }
//             `}
//           >
//             {f.charAt(0).toUpperCase() + f.slice(1)}
//           </button>
//         ))}
//       </div>

//       {/* Messages Table */}
//       <div className="bg-white shadow rounded-xl overflow-hidden">
//         <table className="w-full">
//           <thead className="bg-gray-100">
//             <tr>
//               <th className="p-3 text-left">Name</th>
//               <th className="p-3 text-left">Subject</th>
//               <th className="p-3 text-left">Status</th>
//               <th className="p-3 text-left">Date</th>
//               <th className="p-3 text-left">Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {filteredMessages.map((msg) => (
//               <tr
//                 key={msg.id}
//                 className="border-b hover:bg-gray-50 cursor-pointer"
//               >
//                 <td className="p-3">{msg.name}</td>
//                 <td className="p-3">{msg.subject}</td>
//                 <td className="p-3">
//                   <span
//                     className={`px-3 py-1 rounded-full text-xs font-semibold
//                     ${
//                       msg.status === "open"
//                         ? "bg-red-100 text-red-600"
//                         : msg.status === "pending"
//                         ? "bg-yellow-100 text-yellow-700"
//                         : "bg-green-100 text-green-700"
//                     }`}
//                   >
//                     {msg.status}
//                   </span>
//                 </td>
//                 <td className="p-3">{msg.date}</td>
//                 <td className="p-3">
//                   <button
//                     onClick={() => setSelectedMessage(msg)}
//                     className="text-purple-600 hover:underline"
//                   >
//                     View
//                   </button>
//                 </td>
//               </tr>
//             ))}

//             {filteredMessages.length === 0 && (
//               <tr>
//                 <td
//                   colSpan="5"
//                   className="text-center text-gray-500 p-5"
//                 >
//                   No messages found.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>

//       {/* Message Modal */}
//       {selectedMessage && (
//         <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
//           <div className="bg-white w-96 rounded-xl shadow-xl p-6">
//             <h2 className="text-xl font-bold mb-4">Message Details</h2>

//             <p><strong>Name:</strong> {selectedMessage.name}</p>
//             <p><strong>Email:</strong> {selectedMessage.email}</p>
//             <p><strong>Subject:</strong> {selectedMessage.subject}</p>
//             <p className="mt-2 text-gray-700">{selectedMessage.message}</p>

//             {/* Status Actions */}
//             <div className="mt-5 flex gap-3">
//               <button
//                 onClick={() => updateStatus(selectedMessage.id, "resolved")}
//                 className="px-4 py-2 bg-green-600 text-white rounded-lg"
//               >
//                 Mark Resolved
//               </button>
//               <button
//                 onClick={() => updateStatus(selectedMessage.id, "pending")}
//                 className="px-4 py-2 bg-yellow-500 text-white rounded-lg"
//               >
//                 Mark Pending
//               </button>
//             </div>

//             {/* Reply Box */}
//             <textarea
//               className="w-full mt-4 p-3 border rounded-lg"
//               rows={3}
//               placeholder="Type your reply..."
//               value={reply}
//               onChange={(e) => setReply(e.target.value)}
//             ></textarea>

//             <button
//               onClick={sendReply}
//               className="w-full mt-3 bg-purple-600 text-white py-2 rounded-lg"
//             >
//               Send Reply
//             </button>

//             <button
//               className="w-full mt-3 text-gray-600 underline"
//               onClick={() => setSelectedMessage(null)}
//             >
//               Close
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Messages;


// // 1st code
// import React, { useState, useEffect } from "react";

// const Messages = () => {
//   const [messages, setMessages] = useState([]);
//   const [selectedMessage, setSelectedMessage] = useState(null);
//   const [filter, setFilter] = useState("all");
//   const [reply, setReply] = useState("");

//   // Fetch Messages from DB
//   useEffect(() => {
//     const fetchMessages = async () => {
//       try {
//         const res = await fetch("http://localhost:3000/messages/get"); // ⭐ your API route here
//         const data = await res.json();
//         setMessages(data);
//       } catch (err) {
//         console.error("Failed to fetch messages:", err);
//       }
//     };

//     fetchMessages();
//   }, []);

//   // Filter Messages
//   const filteredMessages =
//     filter === "all"
//       ? messages
//       : messages.filter((msg) => msg.status === filter);

//   // Update Status
//   const updateStatus = async (id, newStatus) => {
//     try {
//       await fetch(`/api/support-messages/${id}`, {
//         method: "PATCH",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ status: newStatus }),
//       });

//       setMessages(
//         messages.map((msg) =>
//           msg.id === id ? { ...msg, status: newStatus } : msg
//         )
//       );
//     } catch (error) {
//       console.error("Failed to update status:", error);
//     }
//   };

//   // Send Reply
//   const sendReply = async () => {
//     if (!reply.trim()) return;

//     try {
//       await fetch(`/api/support-messages/${selectedMessage.id}/reply`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ reply }),
//       });

//       setReply("");
//       alert("Reply sent!");
//     } catch (err) {
//       console.error("Failed to send reply:", err);
//     }
//   };

//   return (
//     <div className="p-8 w-full">
//       <h1 className="text-3xl font-bold mb-6 text-gray-800">Support Messages</h1>

//       {/* Filters */}
//       <div className="flex items-center gap-4 mb-6">
//         {["all", "open", "pending", "resolved"].map((f) => (
//           <button
//             key={f}
//             onClick={() => setFilter(f)}
//             className={`px-4 py-2 rounded-lg text-sm font-medium border
//               ${filter === f
//                 ? "bg-purple-500 text-white"
//                 : "bg-white text-gray-700 border-gray-300"
//               }
//             `}
//           >
//             {f.charAt(0).toUpperCase() + f.slice(1)}
//           </button>
//         ))}
//       </div>

//       {/* Messages Table */}
//       <div className="bg-white shadow rounded-xl overflow-hidden">
//         <table className="w-full">
//           <thead className="bg-gray-100">
//             <tr>
//               <th className="p-3 text-left">Name</th>
//               <th className="p-3 text-left">Subject</th>
//               <th className="p-3 text-left">Status</th>
//               <th className="p-3 text-left">Date</th>
//               <th className="p-3 text-left">Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {filteredMessages.map((msg) => (
//               <tr
//                 key={msg.id}
//                 className="border-b hover:bg-gray-50 cursor-pointer"
//               >
//                 <td className="p-3">{msg.name}</td>
//                 <td className="p-3">{msg.subject}</td>
//                 <td className="p-3">
//                   <span
//                     className={`px-3 py-1 rounded-full text-xs font-semibold
//                     ${
//                       msg.status === "open"
//                         ? "bg-yellow-200 text-yellow-700"
//                         : msg.status === "pending"
//                         ? "bg-yellow-300 text-yellow-800"
//                         : "bg-green-200 text-green-700"
//                     }`}
//                   >
//                     {msg.status}
//                   </span>
//                 </td>
//                 <td className="p-3">{msg.date}</td>
//                 <td className="p-3">
//                   <button
//                     onClick={() => setSelectedMessage(msg)}
//                     className="text-yellow-600 hover:underline"
//                   >
//                     View
//                   </button>
//                 </td>
//               </tr>
//             ))}

//             {filteredMessages.length === 0 && (
//               <tr>
//                 <td colSpan="5" className="text-center text-gray-500 p-5">
//                   No messages found.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>

//       {/* Message Modal */}
//       {selectedMessage && (
//         <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
//           <div className="bg-white w-96 rounded-xl shadow-xl p-6">
//             <h2 className="text-xl font-bold mb-4">Message Details</h2>

//             <p><strong>Name:</strong> {selectedMessage.name}</p>
//             <p><strong>Email:</strong> {selectedMessage.email}</p>
//             <p><strong>Subject:</strong> {selectedMessage.subject}</p>
//             <p className="mt-2 text-gray-700">{selectedMessage.message}</p>

//             {/* Status Actions */}
//             <div className="mt-5 flex gap-3">
//               <button
//                 onClick={() => updateStatus(selectedMessage.id, "resolved")}
//                 className="px-4 py-2 bg-green-600 text-white rounded-lg"
//               >
//                 Mark Resolved
//               </button>
//               <button
//                 onClick={() => updateStatus(selectedMessage.id, "pending")}
//                 className="px-4 py-2 bg-yellow-500 text-white rounded-lg"
//               >
//                 Mark Pending
//               </button>
//             </div>

//             {/* Reply Box */}
//             <textarea
//               className="w-full mt-4 p-3 border rounded-lg"
//               rows={3}
//               placeholder="Type your reply..."
//               value={reply}
//               onChange={(e) => setReply(e.target.value)}
//             ></textarea>

//             <button
//               onClick={sendReply}
//               className="w-full mt-3 bg-yellow-500 text-white py-2 rounded-lg"
//             >
//               Send Reply
//             </button>

//             <button
//               className="w-full mt-3 text-gray-600 underline"
//               onClick={() => setSelectedMessage(null)}
//             >
//               Close
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Messages;



import React, { useState, useEffect } from "react";
import API from "../services/api";

const Messages = () => {
const [messages, setMessages] = useState([]);
const [newMessage, setNewMessage] = useState({
name: "",
email: "",
subject: "",
message: "",
});
const [selectedMessage, setSelectedMessage] = useState(null);
const [filter, setFilter] = useState("all");
const [reply, setReply] = useState("");

// Fetch messages from API
useEffect(() => {
const fetchMessages = async () => {
try {
  const res = await API.get("/messages/get");
    console.log("API response:", res.data);
const list = Array.isArray(res.data.messages) ? res.data.messages : [];
setMessages(list.map((msg) => ({
_id: msg._id,
name: msg.name,
email: msg.email,
subject: msg.subject,
message: msg.message,
status: msg.status || "open",
createdAt: msg.createdAt,
})));
} catch (err) {
console.error("Error fetching messages", err);
}
};
fetchMessages();
}, []);

// Add new message
const handleAddMessage = async () => {
if (!newMessage.name || !newMessage.subject) return;
try {
const response = await API.post("/messages/add", newMessage);
setMessages([...messages, response.data.message]);
setNewMessage({ name: "", email: "", subject: "", message: "" });
} catch (err) {
console.error("Error adding message", err);
}
};

// Delete message
const handleDeleteMessage = async (id) => {
try {
await API.delete(`/messages/${id}`);
setMessages(messages.filter((msg) => msg._id !== id));
} catch (err) {
console.error("Error deleting message", err);
}
};

// Filter messages
const filteredMessages = filter === "all"
? messages
: messages.filter((msg) => msg.status === filter);

// Send reply
const sendReply = async () => {
if (!reply.trim() || !selectedMessage) return;
try {
await API.post(`/messages/${selectedMessage._id}/reply`, { reply });
setReply("");
alert("Reply sent!");
} catch (err) {
console.error("Failed to send reply:", err);
}
};

// Update status
const updateStatus = async (id, status) => {
try {
await API.patch(`/messages/${id}`, { status });
setMessages(messages.map((msg) => msg._id === id ? { ...msg, status } : msg));
} catch (err) {
console.error("Failed to update status:", err);
}
};

return ( <div className="p-8 w-full"> <h1 className="text-3xl font-bold mb-6 text-gray-800">Support Messages</h1>

```
  {/* Add New Message */}
  <div className="bg-white p-6 rounded-lg shadow mb-6">
    <h2 className="text-xl font-semibold mb-4">Add New Message</h2>
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <input
        type="text"
        placeholder="Name"
        value={newMessage.name}
        onChange={(e) => setNewMessage({ ...newMessage, name: e.target.value })}
        className="px-4 py-2 border rounded-lg"
      />
      <input
        type="email"
        placeholder="Email"
        value={newMessage.email}
        onChange={(e) => setNewMessage({ ...newMessage, email: e.target.value })}
        className="px-4 py-2 border rounded-lg"
      />
      <input
        type="text"
        placeholder="Subject"
        value={newMessage.subject}
        onChange={(e) => setNewMessage({ ...newMessage, subject: e.target.value })}
        className="px-4 py-2 border rounded-lg"
      />
      <input
        type="text"
        placeholder="Message"
        value={newMessage.message}
        onChange={(e) => setNewMessage({ ...newMessage, message: e.target.value })}
        className="px-4 py-2 border rounded-lg"
      />
    </div>
    <button
      onClick={handleAddMessage}
      className="mt-4 px-4 py-2 bg-purple-600 text-white rounded-lg"
    >
      Add Message
    </button>
  </div>

  {/* Filters */}
  <div className="flex items-center gap-4 mb-6">
    {["all", "open", "pending", "resolved"].map((f) => (
      <button
        key={f}
        onClick={() => setFilter(f)}
        className={`px-4 py-2 rounded-lg text-sm font-medium border
          ${filter === f
            ? "bg-purple-500 text-white"
            : "bg-white text-gray-700 border-gray-300"
          }`}
      >
        {f.charAt(0).toUpperCase() + f.slice(1)}
      </button>
    ))}
  </div>

  {/* Messages Table */}
  <div className="bg-white shadow rounded-xl overflow-hidden mb-6">
    <table className="w-full">
      <thead className="bg-gray-100">
        <tr>
          <th className="p-3 text-left">Name</th>
          <th className="p-3 text-left">Subject</th>
          <th className="p-3 text-left">Status</th>
          <th className="p-3 text-left">Date</th>
          <th className="p-3 text-left">Actions</th>
        </tr>
      </thead>
      <tbody>
        {filteredMessages.length > 0 ? filteredMessages.map((msg) => (
          <tr key={msg._id} className="border-b hover:bg-gray-50">
            <td className="p-3">{msg.name}</td>
            <td className="p-3">{msg.subject}</td>
            <td className="p-3">{msg.status}</td>
            <td className="p-3">{msg.createdAt}</td>
            <td className="p-3 flex gap-2">
              <button
                onClick={() => setSelectedMessage(msg)}
                className="px-2 py-1 bg-green-500 text-white rounded-lg text-xs"
              >
                View
              </button>
              <button
                onClick={() => handleDeleteMessage(msg._id)}
                className="px-2 py-1 bg-red-600 text-white rounded-lg text-xs"
              >
                Delete
              </button>
            </td>
          </tr>
        )) : (
          <tr>
            <td colSpan="5" className="text-center text-gray-500 p-5">
              No messages found.
            </td>
          </tr>
        )}
      </tbody>
    </table>
  </div>

  {/* Message Modal */}
  {selectedMessage && (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white w-96 rounded-xl shadow-xl p-6">
        <h2 className="text-xl font-bold mb-4">Message Details</h2>
        <p><strong>Name:</strong> {selectedMessage.name}</p>
        <p><strong>Email:</strong> {selectedMessage.email}</p>
        <p><strong>Subject:</strong> {selectedMessage.subject}</p>
        <p className="mt-2 text-gray-700">{selectedMessage.message}</p>

        {/* Status Actions */}
        <div className="mt-5 flex gap-3">
          <button
            onClick={() => updateStatus(selectedMessage._id, "resolved")}
            className="px-4 py-2 bg-green-600 text-white rounded-lg"
          >
            Mark Resolved
          </button>
          <button
            onClick={() => updateStatus(selectedMessage._id, "pending")}
            className="px-4 py-2 bg-purple-500 text-white rounded-lg"
          >
            Mark Pending
          </button>
        </div>

        {/* Reply Box */}
        <textarea
          className="w-full mt-4 p-3 border rounded-lg"
          rows={3}
          placeholder="Type your reply..."
          value={reply}
          onChange={(e) => setReply(e.target.value)}
        ></textarea>

        <button
          onClick={sendReply}
          className="w-full mt-3 bg-blue-500 text-white py-2 rounded-lg"
        >
          Send Reply
        </button>

        <button
          className="w-full mt-3 text-gray-600 underline"
          onClick={() => setSelectedMessage(null)}
        >
          Close
        </button>
      </div>
    </div>
  )}
</div>


);
};

export default Messages;
