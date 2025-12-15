// import Booking from '../models/Booking.mjs';

// // ➤ Create a new booking
// export const createBooking = async (req, res) => {
//   try {
//     const booking = new Booking(req.body);
//     await booking.save();
//     res.status(201).json({ message: 'Booking saved successfully', booking });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: err.message });
//   }
// };

// // ➤ Get all bookings
// export const getAllBookings = async (req, res) => {
//   try {
//     const bookings = await Booking.find().sort({ createdAt: -1 }); // latest first
//     res.status(200).json(bookings);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: err.message });
//   }
// };

// // ➤ Get bookings by user ID (optional)
// export const getBookingsByUser = async (req, res) => {
//   try {
//     const { userId } = req.params;
//     const bookings = await Booking.find({ user: userId }).sort({ createdAt: -1 });
//     res.status(200).json(bookings);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: err.message });
//   }
// };

// // ➤ Get booking by ID
// export const getBookingById = async (req, res) => {
//   try {
//     const booking = await Booking.findById(req.params.id);
//     if (!booking) return res.status(404).json({ message: 'Booking not found' });
//     res.status(200).json(booking);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: err.message });
//   }
// };







// import Booking from '../models/Booking.mjs';
// import Booth from '../models/Booth.mjs'; // Import Booth model

// // ➤ Create a new booking
// export const createBooking = async (req, res) => {
//   try {
//     const { boothId, ...bookingData } = req.body;

//     // Handle booth booking if boothId provided
//     if (boothId) {
//       const booth = await Booth.findById(boothId);
//       if (!booth) return res.status(404).json({ message: 'Booth not found' });
//       if (booth.isBooked) return res.status(400).json({ message: 'Booth already booked' });

//       // Mark booth as booked
//       booth.isBooked = true;
//       await booth.save();

//       // Attach booth info to booking
//       bookingData.boothId = booth._id;
//       bookingData.boothName = booth.name;
//       bookingData.boothLocation = booth.location;
//     }

//     const booking = new Booking(bookingData);
//     await booking.save();
//     res.status(201).json({ message: 'Booking saved successfully', booking });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: err.message });
//   }
// };

// // ➤ Get all bookings
// export const getAllBookings = async (req, res) => {
//   try {
//     const bookings = await Booking.find().sort({ createdAt: -1 }); // latest first
//     res.status(200).json(bookings);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: err.message });
//   }
// };

// // ➤ Get bookings by user ID (optional)
// export const getBookingsByUser = async (req, res) => {
//   try {
//     const { userId } = req.params;
//     const bookings = await Booking.find({ user: userId }).sort({ createdAt: -1 });
//     res.status(200).json(bookings);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: err.message });
//   }
// };

// // ➤ Get booking by ID
// export const getBookingById = async (req, res) => {
//   try {
//     const booking = await Booking.findById(req.params.id);
//     if (!booking) return res.status(404).json({ message: 'Booking not found' });
//     res.status(200).json(booking);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: err.message });
//   }
// };




import Booking from "../models/Booking.mjs";
import Booth from "../models/Booth.mjs";

// ------------------------------------------
// CREATE BOOKING  (Exhibitor Form Submit)
// ------------------------------------------
export const createBooking = async (req, res) => {
  try {
    const { boothId, ...bookingData } = req.body;

    // Booth Selected?
    if (boothId) {
      const booth = await Booth.findById(boothId);
      if (!booth)
        return res.status(404).json({ message: "Booth not found" });

      if (booth.isBooked)
        return res.status(400).json({ message: "Booth already booked" });

      // Mark booth as booked temporarily (Pending State)
      booth.isBooked = true;
      await booth.save();

      // Attach booth info to booking
      bookingData.boothId = booth._id;
      bookingData.boothNumber = booth.boothNumber;
      bookingData.boothLocation = booth.location;
      bookingData.boothSizeSelected = booth.size;
    }

    // New booking
    const booking = new Booking({
      ...bookingData,
      status: "pending", // default
    });

    await booking.save();

    res.status(201).json({
      message: "Booking request sent successfully",
      booking,
    });
  } catch (err) {
    console.error("Create Booking Error:", err);
    res.status(500).json({ message: err.message });
  }
};

// ------------------------------------------
// GET ALL BOOKINGS (Admin Panel)
// ------------------------------------------
export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .sort({ createdAt: -1 })
      .populate("boothId"); // Optional: shows booth info

    res.status(200).json(bookings);
  } catch (err) {
    console.error("Get Bookings Error:", err);
    res.status(500).json({ message: err.message });
  }
};

// ------------------------------------------
// GET BOOKINGS FOR SPECIFIC EXHIBITOR
// ------------------------------------------
export const getBookingsByUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const bookings = await Booking.find({ email: userId }) // or: organizerId
      .sort({ createdAt: -1 });

    res.status(200).json(bookings);
  } catch (err) {
    console.error("Get User Bookings Error:", err);
    res.status(500).json({ message: err.message });
  }
};

// ------------------------------------------
// GET BOOKING BY ID
// ------------------------------------------
export const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking)
      return res.status(404).json({ message: "Booking not found" });

    res.status(200).json(booking);
  } catch (err) {
    console.error("Get Booking Error:", err);
    res.status(500).json({ message: err.message });
  }
};

// ------------------------------------------
// UPDATE BOOKING STATUS  (Admin)
// ------------------------------------------
export const updateBookingStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // approved/rejected

    const booking = await Booking.findById(id);
    if (!booking)
      return res.status(404).json({ message: "Booking not found" });

    booking.status = status;
    await booking.save();

    res.status(200).json({
      message: `Booking ${status} successfully`,
      booking,
    });
  } catch (err) {
    console.error("Update Booking Status Error:", err);
    res.status(500).json({ message: err.message });
  }
};
