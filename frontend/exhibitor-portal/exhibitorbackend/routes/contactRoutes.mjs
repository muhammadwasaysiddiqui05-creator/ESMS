import express from "express";
import { getContacts, addContact, deleteContact } from "../controllers/contactController.mjs";

const router = express.Router();

router.get("/", getContacts);
router.post("/add", addContact);
router.delete("/delete/:id", deleteContact);

export default router;
