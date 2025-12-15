import express from "express";
import {
  createTrendingEvent,
  getTrendingEvents,
  getTrendingEventById,
  updateTrendingEvent,
  deleteTrendingEvent,
} from "../controllers/trendingController.mjs";

const router = express.Router();

// CRUD ROUTES
router.post("/create", createTrendingEvent);
router.get("/", getTrendingEvents);
router.get("/:id", getTrendingEventById);
router.put("/update/:id", updateTrendingEvent);
router.delete("/delete/:id", deleteTrendingEvent);

export default router;
