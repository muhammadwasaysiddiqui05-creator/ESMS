import express from "express";
import { protect, adminOnly } from "../middleware/authMiddleware.mjs";
import { 
  createMessage,
  getMessages,
  getSingleMessage,
  updateMessageStatus,
  deleteMessage 
} from "../controllers/messageController.mjs";

const router = express.Router();

// Public (Attendees/Exhibitors can send messages)
router.post("/add", createMessage);

// Admin view all messages
router.get("/get", protect, adminOnly, getMessages);

// Admin get single message
router.get("/:id", protect, adminOnly, getSingleMessage);

// Admin update status
router.put("/:id", protect, adminOnly, updateMessageStatus);

// Admin delete message
router.delete("/:id", protect, adminOnly, deleteMessage);

export default router;
