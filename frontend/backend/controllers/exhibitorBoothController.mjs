




import Booth from "../models/Booth.mjs";
import Event from "../models/Event.mjs";

// Exhibitor requests a booth for an event
export const createBooth = async (req, res) => {
  try {
    const { eventId, boothNumber, name, size } = req.body;
    const exhibitor = req.user._id; // logged-in user

    // Check if exhibitor already requested a booth for this event
    const existingBooth = await Booth.findOne({ event: eventId, exhibitor });
    if (existingBooth) {
      return res.status(400).json({ message: "You already requested a booth for this event" });
    }

    const booth = await Booth.create({
      event: eventId,
      boothNumber,
      name,
      size,
      exhibitor,
      status: "pending", // default status
    });

    res.status(201).json(booth);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all booths (Admin sees all, Exhibitor sees only their own)
export const getBooths = async (req, res) => {
  try {
    let booths;
    if (req.user.role === "admin") {
      booths = await Booth.find()
        .populate("exhibitor", "name email")
        .populate("event", "title startDate endDate");
    } else {
      booths = await Booth.find({ exhibitor: req.user._id })
        .populate("event", "title startDate endDate");
    }
    res.json(booths);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get a single booth by ID
export const getBoothById = async (req, res) => {
  try {
    const booth = await Booth.findById(req.params.id)
      .populate("exhibitor", "name email")
      .populate("event", "title startDate endDate");

    if (!booth) {
      return res.status(404).json({ message: "Booth not found" });
    }

    // Only allow admin or the exhibitor who owns the booth to view
    if (req.user.role !== "admin" && booth.exhibitor._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Access denied" });
    }

    res.json(booth);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Admin approves/rejects a booth and assigns it to an event
export const updateBoothStatus = async (req, res) => {
  try {
    const booth = await Booth.findById(req.params.id);
    if (!booth) return res.status(404).json({ message: "Booth not found" });

    const { status, eventId } = req.body;

    if (status) booth.status = status; // "approved" / "rejected"
    if (eventId) {
      booth.event = eventId;

      // Add booth to event's booths array if not already present
      const event = await Event.findById(eventId);
      if (event && !event.booths.includes(booth._id)) {
        event.booths.push(booth._id);
        await event.save();
      }
    }

    await booth.save();
    res.json(booth);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
