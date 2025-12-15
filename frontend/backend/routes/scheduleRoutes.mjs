import express from "express";
import {
getSchedules,
getEventSchedules,
getSingleSchedule,
createSchedule,
updateSchedule,
deleteSchedule,
} from "../controllers/scheduleController.mjs";

import { protect } from "../middleware/authMiddleware.mjs"; // optional auth middleware

const router = express.Router();

// Get all schedules
router.get("/get", getSchedules);

// Get schedules for a specific event
router.get("/event/:eventId", getEventSchedules);

// Get a single schedule
router.get("/:id", getSingleSchedule);

// Create a new schedule (protected route)
router.post("/add", protect, createSchedule);

// Update a schedule (protected route)
router.put("/:id", protect, updateSchedule);

// Delete a schedule (protected route)
router.delete("/:id", protect, deleteSchedule);

export default router;
