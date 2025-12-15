// import express from 'express';
// import {
//   createBooking,
//   getAllBookings,
//   getBookingById,
//   getBookingsByUser
// } from '../controllers/bookingController.mjs';

// const router = express.Router();

// // ➤ Create a booking
// router.post('/', createBooking);

// // ➤ Get all bookings
// router.get('/', getAllBookings);

// // ➤ Get booking by ID
// router.get('/:id', getBookingById);

// // ➤ Get bookings by user ID
// router.get('/user/:userId', getBookingsByUser);

// export default router;





// import express from 'express';
// import {
//   createBooking,
//   getAllBookings,
//   getBookingById,
//   getBookingsByUser
// } from '../controllers/bookingController.mjs';

// const router = express.Router();

// // ➤ Create a booking (optional boothId can be sent)
// router.post('/', createBooking);

// // ➤ Get all bookings
// router.get('/', getAllBookings);

// // ➤ Get booking by ID
// router.get('/:id', getBookingById);

// // ➤ Get bookings by user ID
// router.get('/user/:userId', getBookingsByUser);

// export default router;






import express from 'express';
import {
  createBooking,
  getAllBookings,
  getBookingById,
  getBookingsByUser
} from '../controllers/bookingController.mjs';

const router = express.Router();

// ➤ Create a booking (optional boothId can be sent)
router.post('/', createBooking);

// ➤ Get all bookings
router.get('/', getAllBookings);

// ➤ Get bookings by user ID (IMPORTANT: Put before :id)
router.get('/user/:userId', getBookingsByUser);

// ➤ Get booking by ID (keep this LAST)
router.get('/:id', getBookingById);

export default router;
