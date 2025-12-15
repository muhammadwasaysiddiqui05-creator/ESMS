

import React, { useState, useEffect } from "react";
import Navbar from './Navbar';
import Footer from "./Footer";

export default function EventList() {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchEvents = async () => {
    try {
      const res = await fetch("http://localhost:3000/events");
      const data = await res.json();

      // ✅ Extract events array from backend response
      setEvents(data.events || []);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  if (loading)
    return <h3 style={{ textAlign: "center", marginTop: "40px" }}>Loading...</h3>;

  return (
    <>
      <Navbar/>
      <div className="container mt-5">
        <h2 className="text-center mb-4">All Events</h2>

        <div className="row">
          {events.map((e) => (
            <div className="col-md-4 mb-4" key={e._id}>
              <div className="card shadow">
                <img
                  src={e.image}
                  alt=""
                  style={{ height: "200px", objectFit: "cover" }}
                  className="card-img-top"
                />
                <div className="card-body">
                  <h5>{e.title}</h5>
                  <p>{e.location}</p>
                  <p><b>Theme:</b> {e.theme}</p>
                  <p><b>Capacity:</b> {e.capacity}</p>
                  <p>
                    <b>Date:</b> {new Date(e.startDate).toLocaleDateString()} - {new Date(e.endDate).toLocaleDateString()}
                  </p>
                  <button
                    className="btn btn-primary"
                    onClick={() => setSelectedEvent(e)}
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {selectedEvent && (
          <div className="modal fade show" style={{ display: "block", background: "rgba(0,0,0,0.5)" }}>
            <div className="modal-dialog modal-lg">
              <div className="modal-content p-3">
                <h3 className="text-center">{selectedEvent.title}</h3>
                <img
                  src={selectedEvent.image}
                  className="img-fluid rounded mt-3"
                  alt=""
                />
                <p className="mt-3"><b>Start Date:</b> {new Date(selectedEvent.startDate).toLocaleDateString()}</p>
                <p><b>End Date:</b> {new Date(selectedEvent.endDate).toLocaleDateString()}</p>
                <p><b>Location:</b> {selectedEvent.location}</p>
                <p><b>Theme:</b> {selectedEvent.theme}</p>
                <p><b>Capacity:</b> {selectedEvent.capacity}</p>
                <p className="mt-3"><b>Description:</b> {selectedEvent.description}</p>

                <button
                  className="btn btn-purple d-block mx-auto mb-3"
                  onClick={() => setSelectedEvent(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
      <Footer/>
    </>
  );
}
