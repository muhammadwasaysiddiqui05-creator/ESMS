import express from "express";
import { createBooth, getBooths,getBoothById, updateBoothStatus } from "../controllers/exhibitorBoothController.mjs";
import { protect } from "../middleware/authMiddleware.mjs";

const router = express.Router();

// Exhibitor creates a booth
router.post("/", protect, createBooth);

// Get booths
router.get("/", protect, getBooths);

router.get("/:id", protect, getBoothById);

// Admin approves/rejects a booth + assign event
router.put("/:id", protect, updateBoothStatus);

export default router;
