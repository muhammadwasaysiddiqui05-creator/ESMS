import express from "express";
import {
  createCategory,
  getCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
} from "../controllers/eventCategoryController.mjs";

const router = express.Router();

// Create a new category with full details
router.post("/create", createCategory);

// Get all categories
router.get("/all", getCategories);

// Get single category by ID (optional, useful for modal)
router.get("/:id", getCategoryById);

// Update category by ID
router.put("/update/:id", updateCategory);

// Delete category by ID
router.delete("/delete/:id", deleteCategory);

export default router;
