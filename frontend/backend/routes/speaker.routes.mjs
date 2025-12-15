import { Router } from "express";
import {
  getSpeakers,
  getSpeaker,
  createSpeaker,
  updateSpeaker,
  deleteSpeaker,
} from "../controllers/speaker.controller.mjs";

const router = Router();

// GET all speakers
router.get("/", getSpeakers);

// GET single speaker
router.get("/:id", getSpeaker);

// CREATE speaker
router.post("/", createSpeaker);

// UPDATE speaker
router.put("/:id", updateSpeaker);

// DELETE speaker
router.delete("/:id", deleteSpeaker);

export default router;
