import mongoose from "mongoose";
import Schedule from "../models/schedule.mjs";
import Event from "../models/Event.mjs";

// GET all schedules
export const getSchedules = async (req, res) => {
  try {
    const schedules = await Schedule.find()
      .sort({ startTime: 1 })
      .populate("event", "title")
      .populate("speaker", "name");

    return res.status(200).json({
      message: "All schedules fetched successfully",
      schedules,
    });
  } catch (error) {
    console.error("Error fetching schedules:", error);
    return res.status(500).json({ message: error.message });
  }
};

// GET schedules for a single event
export const getEventSchedules = async (req, res) => {
  try {
    const { eventId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(eventId)) {
      return res.status(400).json({ message: "Invalid event ID ❌" });
    }

    const schedules = await Schedule.find({ event: eventId })
      .sort({ startTime: 1 })
      .populate("event", "title")
      .populate("speaker", "name");

    return res.status(200).json({
      message: "Schedules for event fetched successfully",
      schedules,
    });
  } catch (error) {
    console.error("Error fetching event schedules:", error);
    return res.status(500).json({ message: error.message });
  }
};

// GET single schedule
export const getSingleSchedule = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid schedule ID ❌" });
    }

    const schedule = await Schedule.findById(id)
      .populate("event", "title")
      .populate("speaker", "name");

    if (!schedule) {
      return res.status(404).json({ message: "Schedule not found ❌" });
    }

    return res.status(200).json({
      message: "Schedule fetched successfully",
      schedule,
    });
  } catch (error) {
    console.error("Error fetching schedule:", error);
    return res.status(500).json({ message: error.message });
  }
};

// CREATE a schedule
export const createSchedule = async (req, res) => {
  try {
    const {
      event,
      title,
      description,
      speaker,
      location,
      startTime,
      endTime,
    } = req.body;

    // Basic validation
    if (!event || !title || !startTime || !endTime) {
      return res.status(400).json({
        message: "Missing required fields: event, title, startTime, endTime",
      });
    }

    // Check if event exists
    const eventExists = await Event.findById(event);
    if (!eventExists) {
      return res.status(404).json({ message: "Event not found ❌" });
    }

    const newSchedule = new Schedule({
      event,
      title,
      description,
      speaker,
      location,
      startTime,
      endTime,
      createdBy: req.user?._id || null,
    });

    let savedSchedule = await newSchedule.save();

    savedSchedule = await savedSchedule.populate("event", "title");
    savedSchedule = await savedSchedule.populate("speaker", "name");

    return res.status(201).json({
      message: "Schedule item created successfully 🎉",
      schedule: savedSchedule,
    });
  } catch (error) {
    console.error("Error creating schedule:", error);
    return res.status(500).json({ message: error.message });
  }
};

// UPDATE a schedule
export const updateSchedule = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedSchedule = await Schedule.findByIdAndUpdate(id, req.body, {
      new: true,
    })
      .populate("event", "title")
      .populate("speaker", "name");

    if (!updatedSchedule) {
      return res.status(404).json({ message: "Schedule not found ❌" });
    }

    return res.status(200).json({
      message: "Schedule updated successfully",
      schedule: updatedSchedule,
    });
  } catch (error) {
    console.error("Error updating schedule:", error);
    return res.status(500).json({ message: error.message });
  }
};

// DELETE a schedule
export const deleteSchedule = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Schedule.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ message: "Schedule not found ❌" });
    }

    return res.status(200).json({
      message: "Schedule deleted successfully 🗑️",
      deletedSchedule: deleted,
    });
  } catch (error) {
    console.error("Error deleting schedule:", error);
    return res.status(500).json({ message: error.message });
  }
};
