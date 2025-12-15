import express from "express";
import {
  createTeamMember,
  getTeamMembers,
  getTeamMemberById,
  updateTeamMember,
  deleteTeamMember,
} from "../controllers/teammemberController.mjs";

const router = express.Router();

router.get("/", getTeamMembers);                          // GET all
router.get("/:id", getTeamMemberById);                    // GET single
router.post("/create", createTeamMember);                 // CREATE
router.put("/update/:id", updateTeamMember);              // UPDATE
router.delete("/delete/:id", deleteTeamMember);           // DELETE

export default router;
