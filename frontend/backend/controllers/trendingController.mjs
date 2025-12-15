import TrendingEvent from "../models/TrendingEvent.mjs";

// CREATE
export const createTrendingEvent = async (req, res) => {
  try {
    const { title, subtitle, image, description, venue, date } = req.body;

    const event = await TrendingEvent.create({ title, subtitle, image, description, venue, date });

    res.status(201).json({
      success: true,
      message: "Trending event created successfully!",
      event,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// GET ALL
export const getTrendingEvents = async (req, res) => {
  try {
    const events = await TrendingEvent.find().sort({ createdAt: -1 });
    res.json({ success: true, events });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// GET SINGLE
export const getTrendingEventById = async (req, res) => {
  try {
    const event = await TrendingEvent.findById(req.params.id);
    if (!event) return res.status(404).json({ success: false, message: "Event not found" });
    res.json({ success: true, event });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// UPDATE
export const updateTrendingEvent = async (req, res) => {
  try {
    const updatedEvent = await TrendingEvent.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedEvent) return res.status(404).json({ success: false, message: "Event not found" });

    res.json({ success: true, message: "Event updated successfully", event: updatedEvent });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// DELETE
export const deleteTrendingEvent = async (req, res) => {
  try {
    const event = await TrendingEvent.findByIdAndDelete(req.params.id);

    if (!event) return res.status(404).json({ success: false, message: "Event not found" });

    res.json({ success: true, message: "Event deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
