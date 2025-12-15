import express from "express";
import {
  addContact,
  getContacts,
  getContactById,
//   updateContact,
  deleteContact,
} from "../controllers/contactController.mjs";

const router = express.Router();

// CREATE: Add new contact message
router.post("/add", addContact);

// READ: Fetch all messages (admin)
router.get("/", getContacts);

// READ: Fetch a single message by ID
router.get("/:id", getContactById);

// UPDATE: Update a contact message by ID
// router.put("/:id", updateContact);

// DELETE: Delete a contact message by ID
router.delete("/:id", deleteContact);

export default router;
