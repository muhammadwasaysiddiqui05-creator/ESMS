import express from "express";
import {
  createEvent,
  getEvents,
  getEventById,
  getEventsByStatus,
  updateEvent,
  deleteEvent,
  assignBooth
} from "../controllers/eventController.mjs";
import { protect, adminOnly } from "../middleware/authMiddleware.mjs";

const router = express.Router();

router.post("/create", createEvent);
router.get("/get", getEvents);
router.get("/:id", getEventById);

// STATUS FILTER ROUTE
router.get("/status/:status", getEventsByStatus);

router.put("/:id", updateEvent);
router.post("/assign-booth", protect, adminOnly, assignBooth);
router.delete("/:id", deleteEvent);

export default router;
