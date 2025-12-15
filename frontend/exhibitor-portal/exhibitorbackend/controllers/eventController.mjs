// import Event from "../models/Event.mjs";

// // GET all events
// export const getEvents = async (req, res) => {
//   try {
//     const events = await Event.find().sort({ startDate: -1 }).populate('createdBy', 'name'); // Populate 'createdBy' with 'name'

//     return res.status(200).json({
//       message: "All events fetched successfully",
//       events,
//     });
//   } catch (error) {
//     console.error("Error fetching events:", error);
//     return res.status(500).json({ message: error.message });
//   }
// };

// // GET single event by ID
// export const getSingleEvent = async (req, res) => {
//   try {
//     const { id } = req.params;

//     // Check if the provided ID is a valid ObjectId
//     if (!mongoose.Types.ObjectId.isValid(id)) {
//       return res.status(400).json({ message: "Invalid event ID 🚫" });
//     }

//     // Populate the createdBy field (User) and get full details
//     const event = await Event.findById(id).populate('createdBy', 'name'); // Change 'Organizer' to 'User'

//     if (!event) {
//       return res.status(404).json({ message: "Event not found 🚫" });
//     }

//     return res.status(200).json({
//       message: "Event found",
//       event,
//     });
//   } catch (error) {
//     console.error("Error fetching event:", error);
//     return res.status(500).json({ message: error.message });
//   }
// };

// // CREATE an event (Admin Only)
// export const createEvent = async (req, res) => {
//   try {
//     const { title, description, theme, location, startDate, endDate, capacity, status } = req.body;

//     if (!title || !location || !startDate || !endDate) {
//       return res.status(400).json({ message: "Missing required fields" });
//     }

//     const newEvent = new Event({
//       title,
//       description,
//       theme,
//       location,
//       startDate,
//       endDate,
//       capacity: capacity || 0,
//       status: status || "draft",
//       createdBy: req.user?._id || null,
//     });

//     const savedEvent = await newEvent.save();

//     return res.status(201).json({
//       message: "Event created successfully 🎉",
//       event: savedEvent,
//     });
//   } catch (error) {
//     console.error("Error creating event:", error);
//     return res.status(500).json({ message: error.message });
//   }
// };

// // UPDATE an event
// export const updateEvent = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const updateData = req.body;

//     const updatedEvent = await Event.findByIdAndUpdate(id, updateData, { new: true });

//     if (!updatedEvent) {
//       return res.status(404).json({ message: "Event not found" });
//     }

//     return res.status(200).json({
//       message: "Event updated successfully",
//       event: updatedEvent,
//     });
//   } catch (error) {
//     console.error("Error updating event:", error);
//     return res.status(500).json({ message: error.message });
//   }
// };

// // DELETE event
// export const deleteEvent = async (req, res) => {
//   try {
//     const { id } = req.params;

//     const deleted = await Event.findByIdAndDelete(id);

//     if (!deleted) {
//       return res.status(404).json({ message: "Event not found" });
//     }

//     return res.status(200).json({
//       message: "Event deleted successfully",
//       deletedEvent: deleted,
//     });
//   } catch (error) {
//     console.error("Error deleting event:", error);
//     return res.status(500).json({ message: error.message });
//   }
// };

// import mongoose from "mongoose";
// import Event from "../models/Event.mjs";

// // GET all events
// export const getEvents = async (req, res) => {
//   try {
//     const events = await Event.find()
//       .sort({ startDate: -1 })
//       .populate("createdBy", "name");

//     return res.status(200).json({
//       message: "All events fetched successfully",
//       events,
//     });
//   } catch (error) {
//     console.error("Error fetching events:", error);
//     return res.status(500).json({ message: error.message });
//   }
// };

// // GET events by status
// export const getEventsByStatus = async (req, res) => {
//   try {
//     const { status } = req.params;
//     if (!status) {
//       return res.status(400).json({ message: "Status parameter is required" });
//     }

//     const events = await Event.find({ status: status.toLowerCase() })
//       .sort({ startDate: -1 })
//       .populate("createdBy", "name");

//     if (!events || events.length === 0) {
//       return res.status(404).json({ message: `No events found with status "${status}"` });
//     }

//     return res.status(200).json({
//       message: `Events with status "${status}" fetched successfully`,
//       events,
//     });
//   } catch (error) {
//     console.error("Error fetching events by status:", error);
//     return res.status(500).json({ message: error.message });
//   }
// };

// // GET single event by ID
// export const getEventById = async (req, res) => {
//   try {
//     const { id } = req.params;

//     // Validate ObjectId
//     if (!mongoose.Types.ObjectId.isValid(id)) {
//       return res.status(400).json({ message: "Invalid event ID ❌" });
//     }

//     const event = await Event.findById(id).populate("createdBy", "name");

//     if (!event) {
//       return res.status(404).json({ message: "Event not found ❌" });
//     }

//     return res.status(200).json({
//       message: "Event found",
//       event,
//     });
//   } catch (error) {
//     console.error("Error fetching event by ID:", error);
//     return res.status(500).json({ message: error.message });
//   }
// };

// // CREATE an event
// export const createEvent = async (req, res) => {
//   try {
//     const {
//       title,
//       description,
//       theme,
//       location,
//       startDate,
//       endDate,
//       capacity,
//       status,
//     } = req.body;

//     if (!title || !location || !startDate || !endDate) {
//       return res.status(400).json({ message: "Missing required fields" });
//     }

//     const newEvent = new Event({
//       title,
//       description,
//       theme,
//       location,
//       startDate,
//       endDate,
//       capacity: capacity || 0,
//       status: status || "draft",
//       createdBy: req.user?._id || null,
//     });

//     let savedEvent = await newEvent.save();

//     // Return populated event
//     savedEvent = await savedEvent.populate("createdBy", "name");

//     return res.status(201).json({
//       message: "Event created successfully 🎉",
//       event: savedEvent,
//     });
//   } catch (error) {
//     console.error("Error creating event:", error);
//     return res.status(500).json({ message: error.message });
//   }
// };

// // UPDATE an event
// export const updateEvent = async (req, res) => {
//   try {
//     const { id } = req.params;

//     const updatedEvent = await Event.findByIdAndUpdate(id, req.body, {
//       new: true,
//     }).populate("createdBy", "name");

//     if (!updatedEvent) {
//       return res.status(404).json({ message: "Event not found" });
//     }

//     return res.status(200).json({
//       message: "Event updated successfully",
//       event: updatedEvent,
//     });
//   } catch (error) {
//     console.error("Error updating event:", error);
//     return res.status(500).json({ message: error.message });
//   }
// };

// // DELETE event
// export const deleteEvent = async (req, res) => {
//   try {
//     const { id } = req.params;

//     const deleted = await Event.findByIdAndDelete(id);

//     if (!deleted) {
//       return res.status(404).json({ message: "Event not found" });
//     }

//     return res.status(200).json({
//       message: "Event deleted successfully",
//       deletedEvent: deleted,
//     });
//   } catch (error) {
//     console.error("Error deleting event:", error);
//     return res.status(500).json({ message: error.message });
//   }
// };









import Event from "../models/Event.mjs";
import Booth from "../models/Booth.mjs";


// Create new event (Admin only)
export const createEvent = async (req, res) => {
  try {
    const event = await Event.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json(event);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all events
export const getEvents = async (req, res) => {
  try {
    const events = await Event.find().populate("booths");
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single event by ID
export const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id).populate("booths");
    if (!event) return res.status(404).json({ message: "Event not found" });
    res.json(event);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get events filtered by status
export const getEventsByStatus = async (req, res) => {
  const { status } = req.params;
  try {
    const events = await Event.find({ status }).populate("booths");
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update event (Admin only)
export const updateEvent = async (req, res) => {
  try {
    const event = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!event) return res.status(404).json({ message: "Event not found" });
    res.json(event);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete event (Admin only)
export const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });
    res.json({ message: "Event deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Assign a booth to an event (Admin only)
export const assignBooth = async (req, res) => {
  const { eventId, boothId } = req.body;

  try {
    const event = await Event.findById(eventId);
    const booth = await Booth.findById(boothId);

    if (!event) return res.status(404).json({ message: "Event not found" });
    if (!booth) return res.status(404).json({ message: "Booth not found" });

    // Add booth to event if not already added
    if (!event.booths.includes(boothId)) event.booths.push(boothId);
    await event.save();

    // Optionally, you can mark the booth as approved or assigned
    booth.event = eventId;
    await booth.save();

    res.json({ message: "Booth assigned to event successfully", event });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
