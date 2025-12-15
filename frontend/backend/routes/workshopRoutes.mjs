import express from "express";
import {
  createWorkshop,
  getWorkshops,
  getWorkshopById,
  updateWorkshop,
  deleteWorkshop
} from "../controllers/workshopController.mjs";

const router = express.Router();

// CRUD Endpoints
router.post("/create", createWorkshop);
router.get("/", getWorkshops);
router.get("/:id", getWorkshopById);
router.put("/update/:id", updateWorkshop);
router.delete("/delete/:id", deleteWorkshop);

export default router;
