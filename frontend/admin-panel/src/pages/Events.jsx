// import React, { useState, useEffect } from "react";
// import API from "../services/api";

// const EventPage = () => {
//   const [events, setEvents] = useState([]);
//   const [viewEvent, setViewEvent] = useState(null);
//   const [isEditing, setIsEditing] = useState(false);

//   const [newEvent, setNewEvent] = useState({
//     title: "",
//     description: "",
//     theme: "",
//     location: "",
//     startDate: "",
//     endDate: "",
//     capacity: "",
//     status: "upcoming",
//     createdBy: "691dc17675870a1ea8ad0b2d",
//   });

//   // Fetch events
//   useEffect(() => {
//     const fetchEvents = async () => {
//       try {
//         const res = await API.get("/events/get");
//         const list = Array.isArray(res.data.events) ? res.data.events : [];
//         setEvents(list);
//       } catch (err) {
//         console.error("Error fetching events", err);
//       }
//     };
//     fetchEvents();
//   }, []);

//   // Add new event
//   const handleAddEvent = async () => {
//     if (!newEvent.title || !newEvent.startDate) return;

//     try {
//       const response = await API.post("/events/add", newEvent);

//       setEvents([...events, response.data.event]);
//       setNewEvent({
//         title: "",
//         description: "",
//         theme: "",
//         location: "",
//         startDate: "",
//         endDate: "",
//         capacity: "",
//         status: "upcoming",
//         createdBy: "691dc17675870a1ea8ad0b2d",
//       });
//     } catch (error) {
//       console.error("Error adding event", error);
//     }
//   };

//   // Delete event
//   const handleDeleteEvent = async (id) => {
//     try {
//       await API.delete(`/events/${id}`);
//       setEvents(events.filter((ev) => ev._id !== id));
//     } catch (error) {
//       console.error("Error deleting event", error);
//     }
//   };

//   // Update event
//   const handleUpdateEvent = async () => {
//     try {
//       const res = await API.put(`/events/${viewEvent._id}`, viewEvent);

//       setEvents(
//         events.map((ev) => (ev._id === viewEvent._id ? res.data.event : ev))
//       );

//       setIsEditing(false);
//     } catch (err) {
//       console.error("Error updating event", err);
//     }
//   };

//   return (
//     <div className="p-8 min-h-screen bg-gray-100">
//       <h1 className="text-3xl font-bold mb-6 text-gray-800">Event Management</h1>

//       {/* Add Event */}
//       <div className="bg-white p-6 rounded-lg shadow mb-6">
//         <h2 className="text-xl font-semibold mb-4">Add New Event</h2>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//           <input
//             type="text"
//             placeholder="Title"
//             value={newEvent.title}
//             onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
//             className="px-4 py-2 border rounded-lg"
//           />

//           <input
//             type="text"
//             placeholder="Theme"
//             value={newEvent.theme}
//             onChange={(e) => setNewEvent({ ...newEvent, theme: e.target.value })}
//             className="px-4 py-2 border rounded-lg"
//           />

//           <input
//             type="text"
//             placeholder="Location"
//             value={newEvent.location}
//             onChange={(e) =>
//               setNewEvent({ ...newEvent, location: e.target.value })
//             }
//             className="px-4 py-2 border rounded-lg"
//           />

//           <textarea
//             placeholder="Description"
//             value={newEvent.description}
//             onChange={(e) =>
//               setNewEvent({ ...newEvent, description: e.target.value })
//             }
//             className="px-4 py-2 border rounded-lg md:col-span-3"
//           />

//           <input
//             type="datetime-local"
//             value={newEvent.startDate}
//             onChange={(e) =>
//               setNewEvent({ ...newEvent, startDate: e.target.value })
//             }
//             className="px-4 py-2 border rounded-lg"
//           />

//           <input
//             type="datetime-local"
//             value={newEvent.endDate}
//             onChange={(e) =>
//               setNewEvent({ ...newEvent, endDate: e.target.value })
//             }
//             className="px-4 py-2 border rounded-lg"
//           />

//           <input
//             type="number"
//             placeholder="Capacity"
//             value={newEvent.capacity}
//             onChange={(e) =>
//               setNewEvent({ ...newEvent, capacity: e.target.value })
//             }
//             className="px-4 py-2 border rounded-lg"
//           />

//           <select
//             value={newEvent.status}
//             onChange={(e) =>
//               setNewEvent({ ...newEvent, status: e.target.value })
//             }
//             className="px-4 py-2 border rounded-lg"
//           >
//             <option value="upcoming">Upcoming</option>
//             <option value="ongoing">Ongoing</option>
//             <option value="pastevent">Pastevent</option>
//             <option value="eventschedule">Eventschedule</option>
//           </select>
//         </div>

//         <button
//           onClick={handleAddEvent}
//           className="mt-4 px-4 py-2 bg-purple-600 text-white rounded-lg"
//         >
//           Add Event
//         </button>
//       </div>

//       {/* Event List */}
//       <div className="bg-white p-6 rounded-lg shadow">
//         <h2 className="text-xl font-semibold mb-4">Event List</h2>

//         <div className="overflow-x-auto">
//           <table className="min-w-full table-auto border-collapse">
//             <thead className="bg-gray-100">
//               <tr>
//                 <th className="px-4 py-2 text-left text-gray-600">Title</th>
//                 <th className="px-4 py-2 text-left text-gray-600">Theme</th>
//                 <th className="px-4 py-2 text-left text-gray-600">Status</th>
//                 <th className="px-4 py-2 text-left text-gray-600">Location</th>
//                 <th className="px-4 py-2 text-left text-gray-600">Action</th>
//               </tr>
//             </thead>

//             <tbody>
//               {events.length > 0 ? (
//                 events.map((ev) => (
//                   <tr key={ev._id} className="border-b hover:bg-gray-50">
//                     <td className="px-4 py-2">{ev.title}</td>
//                     <td className="px-4 py-2">{ev.theme}</td>
//                     <td className="px-4 py-2">{ev.status}</td>
//                     <td className="px-4 py-2">{ev.location}</td>

//                     <td className="px-4 py-2 flex gap-2">
//                       <button
//                         onClick={() => {
//                           setViewEvent(ev);
//                           setIsEditing(false);
//                         }}
//                         className="px-2 py-1 bg-blue-600 text-white rounded-lg text-xs"
//                       >
//                         View
//                       </button>

//                       <button
//                         onClick={() => handleDeleteEvent(ev._id)}
//                         className="px-2 py-1 bg-red-600 text-white rounded-lg text-xs"
//                       >
//                         Delete
//                       </button>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="5" className="text-center py-4">
//                     No events found
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* VIEW / EDIT MODAL */}
//       {viewEvent && (
//   <div className="fixed inset-0 bg-transparent flex items-center justify-center p-4">
//     <div className="bg-white rounded-lg p-6 w-full max-w-xl shadow-lg">
//       <h2 className="text-2xl font-bold mb-4">
//         {isEditing ? "Edit Event" : "Event Details"}
//       </h2>

//       {/* View Mode */}
//       {!isEditing && (
//         <div className="space-y-2">
//           <p><strong>Title:</strong> {viewEvent.title}</p>
//           <p><strong>Description:</strong> {viewEvent.description}</p>
//           <p><strong>Theme:</strong> {viewEvent.theme}</p>
//           <p><strong>Location:</strong> {viewEvent.location}</p>
//           <p><strong>Status:</strong> {viewEvent.status}</p>
//           <p><strong>Capacity:</strong> {viewEvent.capacity}</p>
//           <p><strong>Start:</strong> {viewEvent.startDate}</p>
//           <p><strong>End:</strong> {viewEvent.endDate}</p>
//         </div>
//       )}

//       {/* Edit Mode */}
//       {isEditing && (
//         <div className="grid grid-cols-1 gap-3">
//           <input
//             type="text"
//             value={viewEvent.title}
//             onChange={(e) =>
//               setViewEvent({ ...viewEvent, title: e.target.value })
//             }
//             className="px-3 py-2 border rounded"
//           />

//           <textarea
//             value={viewEvent.description}
//             onChange={(e) =>
//               setViewEvent({ ...viewEvent, description: e.target.value })
//             }
//             className="px-3 py-2 border rounded"
//           />

//           <input
//             type="text"
//             value={viewEvent.theme}
//             onChange={(e) =>
//               setViewEvent({ ...viewEvent, theme: e.target.value })
//             }
//             className="px-3 py-2 border rounded"
//           />

//           <input
//             type="text"
//             value={viewEvent.location}
//             onChange={(e) =>
//               setViewEvent({ ...viewEvent, location: e.target.value })
//             }
//             className="px-3 py-2 border rounded"
//           />

//           <input
//             type="datetime-local"
//             value={viewEvent.startDate}
//             onChange={(e) =>
//               setViewEvent({ ...viewEvent, startDate: e.target.value })
//             }
//             className="px-3 py-2 border rounded"
//           />

//           <input
//             type="datetime-local"
//             value={viewEvent.endDate}
//             onChange={(e) =>
//               setViewEvent({ ...viewEvent, endDate: e.target.value })
//             }
//             className="px-3 py-2 border rounded"
//           />

//           <input
//             type="number"
//             value={viewEvent.capacity}
//             onChange={(e) =>
//               setViewEvent({ ...viewEvent, capacity: e.target.value })
//             }
//             className="px-3 py-2 border rounded"
//           />

//           <select
//             value={viewEvent.status}
//             onChange={(e) =>
//               setViewEvent({ ...viewEvent, status: e.target.value })
//             }
//             className="px-3 py-2 border rounded"
//           >
//             <option value="upcoming">Upcoming</option>
//             <option value="ongoing">Ongoing</option>
//             <option value="pastevent">Pastevent</option>
//             <option value="eventschedule">EventSchedule</option>
//           </select>
//         </div>
//       )}

//       <div className="flex justify-end gap-2 mt-6">
//         {!isEditing && (
//           <button
//             onClick={() => setIsEditing(true)}
//             className="px-4 py-2 bg-green-600 text-white rounded"
//           >
//             Edit
//           </button>
//         )}

//         {isEditing && (
//           <button
//             onClick={handleUpdateEvent}
//             className="px-4 py-2 bg-purple-600 text-white rounded"
//           >
//             Save
//           </button>
//         )}

//         <button
//           onClick={() => setViewEvent(null)}
//           className="px-4 py-2 bg-gray-500 text-white rounded"
//         >
//           Close
//         </button>
//       </div>
//     </div>
//   </div>
// )}

//     </div>
//   );
// };

// export default EventPage;






import React, { useState, useEffect } from "react";
import API from "../services/api";

const EventPage = () => {
  const [events, setEvents] = useState([]);
  const [viewEvent, setViewEvent] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const [newEvent, setNewEvent] = useState({
    title: "",
    description: "",
    theme: "",
    location: "",
    startDate: "",
    endDate: "",
    capacity: "",
    status: "upcoming",
    createdBy: "691dc17675870a1ea8ad0b2d",
  });

  // Fetch events
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await API.get("/events/get");
        setEvents(Array.isArray(res.data.events) ? res.data.events : []);
      } catch (err) {
        console.error("Error fetching events", err);
      }
    };
    fetchEvents();
  }, []);

  // Add Event
  const handleAddEvent = async () => {
    if (!newEvent.title || !newEvent.startDate || !newEvent.endDate || !newEvent.location) {
      alert("Please fill all required fields");
      return;
    }

    try {
      const response = await API.post("/events/add", newEvent);

      setEvents([...events, response.data.event]);

      setNewEvent({
        title: "",
        description: "",
        theme: "",
        location: "",
        startDate: "",
        endDate: "",
        capacity: "",
        status: "upcoming",
        createdBy: "691dc17675870a1ea8ad0b2d",
      });
    } catch (error) {
      console.error("Error adding event", error);
    }
  };

  // Delete Event
  const handleDeleteEvent = async (id) => {
    try {
      await API.delete(`/events/${id}`);
      setEvents(events.filter((ev) => ev._id !== id));
    } catch (error) {
      console.error("Error deleting event", error);
    }
  };

  // Update Event
  const handleUpdateEvent = async () => {
    try {
      const res = await API.put(`/events/${viewEvent._id}`, viewEvent);

      setEvents(
        events.map((ev) => (ev._id === viewEvent._id ? res.data.event : ev))
      );

      setIsEditing(false);
    } catch (err) {
      console.error("Error updating event", err);
    }
  };

  return (
    <div className="p-10 min-h-screen bg-[#f6f7fb] ml-64 transition-all">

      <h1 className="text-3xl font-bold mb-6 text-[#1a237e]">Event Management</h1>

      {/* Add Event Section */}
      <div className="bg-white p-8 rounded-xl shadow-lg border border-blue-100 mb-6">
        <h2 className="text-xl font-semibold mb-6 text-[#3949ab]">Add New Event</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          <input
            type="text"
            placeholder="Title"
            value={newEvent.title}
            onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
            className="p-3 border rounded-lg shadow-sm"
          />

          <input
            type="text"
            placeholder="Theme"
            value={newEvent.theme}
            onChange={(e) => setNewEvent({ ...newEvent, theme: e.target.value })}
            className="p-3 border rounded-lg shadow-sm"
          />

          <input
            type="text"
            placeholder="Location"
            value={newEvent.location}
            onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
            className="p-3 border rounded-lg shadow-sm"
          />

          <textarea
            placeholder="Description"
            value={newEvent.description}
            onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
            className="p-3 border rounded-lg shadow-sm md:col-span-3"
          />

          <input
            type="datetime-local"
            value={newEvent.startDate}
            onChange={(e) => setNewEvent({ ...newEvent, startDate: e.target.value })}
            className="p-3 border rounded-lg shadow-sm"
          />

          <input
            type="datetime-local"
            value={newEvent.endDate}
            onChange={(e) => setNewEvent({ ...newEvent, endDate: e.target.value })}
            className="p-3 border rounded-lg shadow-sm"
          />

          <input
            type="number"
            placeholder="Capacity"
            value={newEvent.capacity}
            onChange={(e) => setNewEvent({ ...newEvent, capacity: e.target.value })}
            className="p-3 border rounded-lg shadow-sm"
          />

          <select
            value={newEvent.status}
            onChange={(e) => setNewEvent({ ...newEvent, status: e.target.value })}
            className="p-3 border rounded-lg shadow-sm"
          >
            <option value="upcoming">Upcoming</option>
            <option value="ongoing">Ongoing</option>
            <option value="pastevent">Past Event</option>
            <option value="eventschedule">Event Schedule</option>
          </select>
        </div>

        <button
          onClick={handleAddEvent}
          className="mt-6 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-md"
        >
          Add Event
        </button>
      </div>

      {/* Event List */}
      <div className="bg-white p-8 rounded-xl shadow-lg border border-blue-100">
        <h2 className="text-xl font-semibold mb-4 text-[#3949ab]">Event List</h2>

        <div className="overflow-x-auto">
          <table className="min-w-full table-auto">
            <thead className="bg-blue-50">
              <tr>
                <th className="px-4 py-2">Title</th>
                <th className="px-4 py-2">Theme</th>
                <th className="px-4 py-2">Status</th>
                <th className="px-4 py-2">Location</th>
                <th className="px-4 py-2">Action</th>
              </tr>
            </thead>

            <tbody>
              {events.length > 0 ? (
                events.map((ev) => (
                  <tr key={ev._id} className="border-b">
                    <td className="px-4 py-2">{ev.title}</td>
                    <td className="px-4 py-2">{ev.theme}</td>
                    <td className="px-4 py-2">{ev.status}</td>
                    <td className="px-4 py-2">{ev.location}</td>
                    <td className="px-4 py-2 flex gap-2">
                      <button
                        onClick={() => { setViewEvent(ev); setIsEditing(false); }}
                        className="px-3 py-1 bg-blue-600 text-white rounded-md"
                      >
                        View
                      </button>
                      <button
                        onClick={() => handleDeleteEvent(ev._id)}
                        className="px-3 py-1 bg-red-600 text-white rounded-md"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="5" className="text-center py-4">No events found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* View / Edit Modal */}
      {viewEvent && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-[999]">
          <div className="bg-white rounded-xl p-8 w-full max-w-xl shadow-lg">
            <h2 className="text-2xl font-semibold mb-4 text-[#1a237e]">
              {isEditing ? "Edit Event" : "Event Details"}
            </h2>

            {!isEditing ? (
              <div className="text-gray-700 space-y-2">
                <p><strong>Title:</strong> {viewEvent.title}</p>
                <p><strong>Description:</strong> {viewEvent.description}</p>
                <p><strong>Theme:</strong> {viewEvent.theme}</p>
                <p><strong>Location:</strong> {viewEvent.location}</p>
                <p><strong>Status:</strong> {viewEvent.status}</p>
                <p><strong>Capacity:</strong> {viewEvent.capacity}</p>
                <p><strong>Start:</strong> {viewEvent.startDate}</p>
                <p><strong>End:</strong> {viewEvent.endDate}</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-3">
                <input
                  type="text"
                  value={viewEvent.title}
                  onChange={(e) => setViewEvent({ ...viewEvent, title: e.target.value })}
                  className="p-3 border rounded-lg"
                />

                <textarea
                  value={viewEvent.description}
                  onChange={(e) => setViewEvent({ ...viewEvent, description: e.target.value })}
                  className="p-3 border rounded-lg"
                />

                <input
                  type="text"
                  value={viewEvent.theme}
                  onChange={(e) => setViewEvent({ ...viewEvent, theme: e.target.value })}
                  className="p-3 border rounded-lg"
                />

                <input
                  type="text"
                  value={viewEvent.location}
                  onChange={(e) => setViewEvent({ ...viewEvent, location: e.target.value })}
                  className="p-3 border rounded-lg"
                />

                <input
                  type="datetime-local"
                  value={viewEvent.startDate}
                  onChange={(e) => setViewEvent({ ...viewEvent, startDate: e.target.value })}
                  className="p-3 border rounded-lg"
                />

                <input
                  type="datetime-local"
                  value={viewEvent.endDate}
                  onChange={(e) => setViewEvent({ ...viewEvent, endDate: e.target.value })}
                  className="p-3 border rounded-lg"
                />

                <input
                  type="number"
                  value={viewEvent.capacity}
                  onChange={(e) => setViewEvent({ ...viewEvent, capacity: e.target.value })}
                  className="p-3 border rounded-lg"
                />

                <select
                  value={viewEvent.status}
                  onChange={(e) => setViewEvent({ ...viewEvent, status: e.target.value })}
                  className="p-3 border rounded-lg"
                >
                  <option value="upcoming">Upcoming</option>
                  <option value="ongoing">Ongoing</option>
                  <option value="pastevent">Past Event</option>
                  <option value="eventschedule">Event Schedule</option>
                </select>
              </div>
            )}

            <div className="flex justify-end gap-3 mt-6">
              {!isEditing && (
                <button
                  onClick={() => setIsEditing(true)}
                  className="px-5 py-2 bg-green-600 text-white rounded-lg"
                >
                  Edit
                </button>
              )}

              {isEditing && (
                <button
                  onClick={handleUpdateEvent}
                  className="px-5 py-2 bg-blue-600 text-white rounded-lg"
                >
                  Save
                </button>
              )}

              <button
                onClick={() => setViewEvent(null)}
                className="px-5 py-2 bg-gray-600 text-white rounded-lg"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default EventPage;
