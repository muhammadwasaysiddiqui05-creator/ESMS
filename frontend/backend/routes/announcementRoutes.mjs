import express from "express";
import {
  createAnnouncements,
  getAnnouncements,
  getAnnouncementsById,
  updateAnnouncements,
  deleteAnnouncements,
} from "../controllers/announcementController.mjs";

const router = express.Router();

router.post("/create", createAnnouncements);
router.get("/", getAnnouncements);
router.get("/:id", getAnnouncementsById);
router.put("/:id", updateAnnouncements);
router.delete("/:id", deleteAnnouncements);

export default router