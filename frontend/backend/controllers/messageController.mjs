import Message from "../models/Message.mjs";
import mongoose from "mongoose";

// GET all or filtered messages
// GET all or filtered messages
export const getMessages = async (req, res) => {
  try {
    const { status } = req.query;

    let query = {};
    if (status && status !== "all") {
      query.status = status;
    }

    // Add 'email' to the select method to fetch the email field
    const messages = await Message.find(query)
      .sort({ createdAt: -1 }) // newest first
      .select("name email subject status createdAt"); // Added 'email' here

    return res.status(200).json({
      message: "Messages fetched successfully",
      messages,
    });
  } catch (error) {
    console.error("Error fetching messages:", error);
    return res.status(500).json({ message: error.message });
  }
};


// GET single message
export const getSingleMessage = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid ID" });
    }

    const msg = await Message.findById(id);

    if (!msg) {
      return res.status(404).json({ message: "Message not found" });
    }

    return res.status(200).json({
      message: "Message retrieved",
      data: msg,
    });
  } catch (error) {
    console.error("Error fetching single message:", error);
    return res.status(500).json({ message: error.message });
  }
};

// CREATE a new support message
export const createMessage = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !subject || !message) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const newMsg = new Message({
      name,
      email,
      subject,
      message,
      userId: req.user?._id || null,
    });

    const saved = await newMsg.save();

    return res.status(201).json({
      message: "Support message sent!",
      data: saved,
    });
  } catch (error) {
    console.error("Error creating message:", error);
    return res.status(500).json({ message: error.message });
  }
};

// UPDATE message status
export const updateMessageStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!["open", "pending", "resolved"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const updated = await Message.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Message not found" });
    }

    return res.status(200).json({
      message: "Status updated",
      data: updated,
    });
  } catch (error) {
    console.error("Error updating message:", error);
    return res.status(500).json({ message: error.message });
  }
};

// DELETE message
export const deleteMessage = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Message.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ message: "Message not found" });
    }

    return res.status(200).json({
      message: "Message deleted successfully",
      deleted,
    });
  } catch (error) {
    console.error("Error deleting message:", error);
    return res.status(500).json({ message: error.message });
  }
};
