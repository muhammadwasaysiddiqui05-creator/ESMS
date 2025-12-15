import express from "express";
import {
  createEvent,
  getEvents,
  getEventById,
  getEventsByStatus,
  updateEvent,
  deleteEvent,
  assignBooth, // Add this if you want booth assignment via API
} from "../controllers/eventController.mjs"; // Use the correct filename

import { protect, admin } from "../middlewares/authmiddileware.mjs";

const router = express.Router();

// Public / Protected routes
router.get("/", getEvents);
router.get("/:id", protect, getEventById);

// Filter by status
router.get("/status/:status", protect, getEventsByStatus);

// Admin routes
router.post("/create", protect, admin, createEvent);
router.put("/:id", protect, admin, updateEvent);
router.delete("/:id", protect, admin, deleteEvent);

// Assign booth to event (Admin only)
router.post("/assign-booth", protect, admin, assignBooth);

export default router;
