import React, { useState, useEffect } from "react";

export default function EventList() {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchEvents = async () => {
    try {
      const res = await fetch("http://localhost:3000/events");
      const data = await res.json();
      setEvents(data);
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

      {selectedEvent && (
        <div className="modal fade show" style={{ display: "block", background: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content p-3">

              <button
                className="btn-close ms-auto"
                onClick={() => setSelectedEvent(null)}
              ></button>

              <h3 className="text-center">{selectedEvent.title}</h3>

              <img
                src={selectedEvent.image}
                className="img-fluid rounded mt-3"
                alt=""
              />

              <p className="mt-3"><b>Date:</b> {selectedEvent.date}</p>
              <p><b>Location:</b> {selectedEvent.location}</p>
              <p><b>Status:</b> {selectedEvent.status}</p>
              <p className="mt-3">{selectedEvent.description}</p>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
