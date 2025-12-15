
// // import express from "express";
// // import { 
// //   bookBooth, 
// //   getAllBooths, 
// //   createBooth, 
// //   updateBooth, 
// //   deleteBooth 
// // } from "../controllers/boothController.mjs";

// // const router = express.Router();

// // // Get all booths
// // router.get("/", getAllBooths);

// // // Create a new booth
// // router.post("/create", createBooth);

// // // Update a booth by ID
// // router.put("/update/:id", updateBooth);

// // // Delete a booth by ID
// // router.delete("/delete/:id", deleteBooth);

// // // Book a booth for a specific date
// // router.post("/book", bookBooth);

// // export default router;











// import express from "express";
// import Booth from "../models/Booth.mjs";

// const router = express.Router();

// // GET all booths
// router.get("/", async (req, res) => {
//   try {
//     const booths = await Booth.find();
//     res.json({ success: true, booths });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// });

// // CREATE a booth
// router.post("/create", async (req, res) => {
//   try {
//     const { boothNumber, name, size, elements, bookedDates } = req.body;

//     // Auto-calculate amount
//     const SIZE_PRICES = { "3x3": 5000, "4x4": 8000, "6x6": 12000 };
//     const ELEMENT_PRICES = { table: 500, chair: 200, shelf: 700, screen: 1500, banner: 300 };

//     let amount = SIZE_PRICES[size] || 0;
//     (elements || []).forEach(el => {
//       amount += (ELEMENT_PRICES[el.type] || 0) * (el.count || 0);
//     });

//     const newBooth = new Booth({
//       boothNumber,
//       name,
//       size,
//       elements,
//       amount,
//       bookedDates
//     });

//     await newBooth.save();
//     res.json({ success: true, booth: newBooth });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// });

// // UPDATE a booth
// router.put("/update/:id", async (req, res) => {
//   try {
//     const { boothNumber, name, size, elements, bookedDates } = req.body;

//     const SIZE_PRICES = { "3x3": 5000, "4x4": 8000, "6x6": 12000 };
//     const ELEMENT_PRICES = { table: 500, chair: 200, shelf: 700, screen: 1500, banner: 300 };

//     let amount = SIZE_PRICES[size] || 0;
//     (elements || []).forEach(el => {
//       amount += (ELEMENT_PRICES[el.type] || 0) * (el.count || 0);
//     });

//     const updatedBooth = await Booth.findByIdAndUpdate(
//       req.params.id,
//       { boothNumber, name, size, elements, amount, bookedDates },
//       { new: true }
//     );

//     res.json({ success: true, booth: updatedBooth });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// });

// // DELETE a booth
// router.delete("/delete/:id", async (req, res) => {
//   try {
//     await Booth.findByIdAndDelete(req.params.id);
//     res.json({ success: true });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// });

// export default router;








import express from "express";
import {
  createBooth,
  getBooths,
  getBoothById,
  updateBooth,
  deleteBooth,
  updateBoothStatus,
  bookBooth
} from "../controllers/boothController.mjs";

// import { protect } from "../middleware/authMiddleware.mjs";
// import { adminOnly } from "../middleware/authMiddleware.mjs";

const router = express.Router();

/* =====================================================
   COMMON (Protected)
===================================================== */

// Get booths (Admin = all | Exhibitor = own)
router.get("/",  getBooths);

// Get single booth
router.get("/:id",  getBoothById);


/* =====================================================
   EXHIBITOR
===================================================== */

// Request a booth for event
router.post("/request",  createBooth);

// Book booth date
router.post("/book",  bookBooth);


/* =====================================================
   ADMIN
===================================================== */

// Create master booth
router.post("/create",  createBooth);

// Update booth
router.put("/update/:id",  updateBooth);

// Delete booth
router.delete("/delete/:id",  deleteBooth);

// Approve / Reject booth
router.put("/status/:id",  updateBoothStatus);

export default router;
