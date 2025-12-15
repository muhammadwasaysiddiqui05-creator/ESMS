import express from "express";
import exhibitorController from "../controllers/exhibitorController.mjs";

const router = express.Router();

// Routes for exhibitors
router.get("/get", exhibitorController.allExhibitors); // Get all exhibitors
router.get("/:id", exhibitorController.singleExhibitor);  // Get a single exhibitor by ID
router.post("/add", exhibitorController.addExhibitor);  // Add a new exhibitor
router.put("/:id", exhibitorController.editExhibitor);  // Edit an exhibitor
router.delete("/:id", exhibitorController.deleteExhibitor);  // Delete an exhibitor

export default router;
