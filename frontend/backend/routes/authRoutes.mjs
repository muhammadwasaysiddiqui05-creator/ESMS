import express from "express";
import authController from "../controllers/authController.mjs";
import { protect } from "../middleware/authMiddleware.mjs";


const router = express.Router();

router.post("/signup", authController.signup);
router.post("/login", authController.login);
router.get("/get", authController.users);
router.get("/profile",protect ,authController.getProfile);
router.put("/profile", protect  ,authController.updateProfile);
router.delete("/delete/:id", protect, authController.deleteUser);

export default router;



// import express from "express";
// import authController from "../controllers/authController.mjs";
// import { protect } from "../middleware/authMiddleware.mjs"; // JWT middleware

// const router = express.Router();

// // Public routes
// router.post("/signup", authController.signup);
// router.post("/login", authController.login);

// // Protected routes
// router.get("/profile", protect, authController.getProfile);       // Get logged-in user profile
// router.put("/profile", protect, authController.updateProfile);    // Update logged-in user profile
// router.get("/all", protect, authController.users);                // Fetch all users (admin only if you add role check)

// export default router;
