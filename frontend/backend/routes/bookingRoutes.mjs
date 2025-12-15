import express from 'express';
import {
  createBooking,
  getAllBookings,
  getBookingById,
  getBookingsByUser,
  updateBookingStatus, // <-- import this from controller
} from '../controllers/bookingController.mjs';

const router = express.Router();

// ➤ Create a booking (optional boothId can be sent)
router.post('/', createBooking);

// ➤ Get all bookings
router.get('/', getAllBookings);

// ➤ Get booking by ID
router.get('/:id', getBookingById);

// ➤ Get bookings by user ID
router.get('/user/:userId', getBookingsByUser);

// ➤ Update booking status (for admin)
router.put('/update/:id', updateBookingStatus); // <-- NEW

export default router;
