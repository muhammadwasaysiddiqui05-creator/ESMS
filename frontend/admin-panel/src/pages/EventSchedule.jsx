

import React, { useEffect, useState } from "react";
import API from "../services/api";

export default function SchedulePage() {
  const [form, setForm] = useState({
    event: "",
    title: "",
    description: "",
    speaker: [],
    location: "",
    startTime: "",
    endTime: "",
    status: "draft",
  });

  const [events, setEvents] = useState([]);
  const [speakers, setSpeakers] = useState([]);
  const [schedules, setSchedules] = useState([]);

  useEffect(() => {
    fetchEvents();
    fetchSpeakers();
    fetchSchedules();
  }, []);

  const fetchEvents = async () => {
    const res = await API.get("/events/get");
    setEvents(Array.isArray(res.data) ? res.data : res.data.events || []);
  };
  
const fetchSpeakers = async () => {
  const res = await API.get("/speakers/get");
  console.log(res)
  setSpeakers(Array.isArray(res.data) ? res.data : res.data.speakers || []);
};


  const fetchSchedules = async () => {
    const res = await API.get("/schedule/get");
    setSchedules(res.data.schedules);
  };

  const addSchedule = async () => {
    await API.post("/schedule/add", form);
    fetchSchedules();

    setForm({
      event: "",
      title: "",
      description: "",
      speaker: [],
      location: "",
      startTime: "",
      endTime: "",
      status: "draft",
    });
  };

  const deleteSchedule = async (id) => {
    await API.delete(`/schedule/${id}`);
    fetchSchedules();
  };

  return (
    <div className="p-6 space-y-6">
      {/* Add Schedule Form */}
      <div className="p-4 rounded-xl shadow bg-white">
        <h2 className="text-xl font-bold mb-4">Add New Schedule</h2>

        <div className="grid grid-cols-2 gap-4">
{/* Event Dropdown */}
<select
  className="p-2 rounded border"
  value={form.event}
  onChange={(e) => setForm({ ...form, event: e.target.value })}
>
  <option value="">Select Event</option>
  {Array.isArray(events) && events.map((ev) => (
    <option key={ev._id} value={ev._id}>
      {ev.title}
    </option>
  ))}
</select>


          <input
            className="p-2 rounded border"
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />

          <input
            className="p-2 rounded border col-span-2"
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />

          <input
            className="p-2 rounded border"
            placeholder="Location"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
          />

          {/* Speaker Dropdown (Multi-select) */}
          <select
  className="p-2 rounded border"
  multiple
  onChange={(e) =>
    setForm({
      ...form,
      speaker: [...e.target.selectedOptions].map((o) => o.value),
    })
  }
>
  {Array.isArray(speakers) && speakers.map((s) => (
    <option key={s._id || s.id} value={s._id || s.id}>
      {s.name}
    </option>
  ))}
</select>


          <input
            type="datetime-local"
            className="p-2 rounded border"
            value={form.startTime}
            onChange={(e) => setForm({ ...form, startTime: e.target.value })}
          />

          <input
            type="datetime-local"
            className="p-2 rounded border"
            value={form.endTime}
            onChange={(e) => setForm({ ...form, endTime: e.target.value })}
          />
        </div>

        <button
          className="mt-4 px-4 py-2 rounded bg-black text-white"
          onClick={addSchedule}
        >
          Add Schedule
        </button>
      </div>

      {/* Schedule List */}
      <div className="p-4 rounded-xl shadow bg-white">
        <h2 className="text-xl font-bold mb-4">All Schedules</h2>

        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="p-2">Title</th>
              <th className="p-2">Event</th>
              <th className="p-2">Speakers</th>
              <th className="p-2">Time</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>

          <tbody>
            {schedules.map((s) => (
              <tr key={s._id} className="border-b">
                <td className="p-2">{s.title}</td>
                <td className="p-2">{s.event?.title}</td>
                <td className="p-2">
                  {s.speaker?.map((sp) => sp.name).join(", ")}
                </td>
                <td className="p-2">
                  {new Date(s.startTime).toLocaleString()} to{" "}
                  {new Date(s.endTime).toLocaleString()}
                </td>

                <td className="p-2 space-x-2">
                  <button
                    className="px-3 py-1 rounded bg-red-500 text-white"
                    onClick={() => deleteSchedule(s._id)}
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
}
