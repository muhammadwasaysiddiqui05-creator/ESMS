import express from "express";
import {
  getAllFAQs,
  getFAQById,
  createFAQ,
  updateFAQ,
  deleteFAQ,
} from "../controllers/faqController.mjs";

const router = express.Router();

router.get("/", getAllFAQs);
router.get("/:id", getFAQById);
router.post("/create", createFAQ);
router.put("/update/:id", updateFAQ);
router.delete("/delete/:id", deleteFAQ);

export default router;
