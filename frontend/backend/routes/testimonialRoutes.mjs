import express from "express";
import {
  getTestimonials,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
} from "../controllers/testimonialController.mjs";

const router = express.Router();

// GET all
router.get("/", getTestimonials);

// CREATE
router.post("/create", createTestimonial);

// UPDATE
router.put("/update/:id", updateTestimonial);

// DELETE
router.delete("/delete/:id", deleteTestimonial);

export default router;
