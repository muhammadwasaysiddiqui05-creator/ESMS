import React, { useState } from "react";

// Mock attendees data
const mockAttendees = [
  { id: 1, name: "John Doe", email: "john@example.com", status: "Confirmed", registeredOn: "2025-01-10" },
  { id: 2, name: "Sarah Smith", email: "sarah@attendee.com", status: "Pending", registeredOn: "2025-01-15" },
  { id: 3, name: "Mike Johnson", email: "mike@events.com", status: "Cancelled", registeredOn: "2025-01-05" },
  { id: 4, name: "Anna Lee", email: "anna@attendee.com", status: "Confirmed", registeredOn: "2025-01-20" },
  { id: 5, name: "David Park", email: "david@expo.com", status: "Pending", registeredOn: "2025-01-12" },
];

const AttendeesPage = () => {
  const [attendees, setAttendees] = useState(mockAttendees);
  const [filterStatus, setFilterStatus] = useState("All");
  const [search, setSearch] = useState("");

  const filteredAttendees = attendees.filter(
    (a) =>
      (filterStatus === "All" || a.status === filterStatus) &&
      (a.name.toLowerCase().includes(search.toLowerCase()) ||
       a.email.toLowerCase().includes(search.toLowerCase()))
  );

  const updateStatus = (id, newStatus) => {
    setAttendees(
      attendees.map((a) =>
        a.id === id ? { ...a, status: newStatus } : a
      )
    );
  };

  return (
    <div className="p-8 min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Attendee Management</h1>

      {/* Filters */}
      <div className="flex flex-col md:flex-row justify-between mb-6 gap-4">
        <div className="flex gap-2">
          {["All", "Confirmed", "Pending", "Cancelled"].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-4 py-2 rounded-lg border ${
                filterStatus === status
                  ? "bg-purple-600 text-white"
                  : "bg-white text-gray-700 border-gray-300"
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        <input
          type="text"
          placeholder="Search by name or email"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-4 py-2 border rounded-lg w-full md:w-64"
        />
      </div>

      {/* Attendees Table */}
      <div className="bg-white shadow rounded-lg overflow-x-auto">
        <table className="min-w-full table-auto border-collapse">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 text-left text-gray-600">Name</th>
              <th className="px-4 py-2 text-left text-gray-600">Email</th>
              <th className="px-4 py-2 text-left text-gray-600">Status</th>
              <th className="px-4 py-2 text-left text-gray-600">Registered On</th>
              <th className="px-4 py-2 text-left text-gray-600">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredAttendees.length > 0 ? (
              filteredAttendees.map((attendee) => (
                <tr key={attendee.id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-2">{attendee.name}</td>
                  <td className="px-4 py-2">{attendee.email}</td>
                  <td className="px-4 py-2">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        attendee.status === "Confirmed"
                          ? "bg-green-100 text-green-700"
                          : attendee.status === "Pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {attendee.status}
                    </span>
                  </td>
                  <td className="px-4 py-2">{attendee.registeredOn}</td>
                  <td className="px-4 py-2 flex gap-2">
                    {["Confirmed", "Pending", "Cancelled"].map((status) => (
                      <button
                        key={status}
                        onClick={() => updateStatus(attendee.id, status)}
                        className="px-2 py-1 bg-purple-600 text-white rounded-lg text-xs"
                      >
                        {status}
                      </button>
                    ))}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center text-gray-500 p-5">
                  No attendees found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AttendeesPage;
