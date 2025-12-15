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






import Booking from '../models/Booking.mjs';
import Booth from '../models/Booth.mjs'; // Import Booth model

// ➤ Create a new booking
export const createBooking = async (req, res) => {
  try {
    const { boothId, ...bookingData } = req.body;

    // Handle booth booking if boothId provided
    if (boothId) {
      const booth = await Booth.findById(boothId);
      if (!booth) return res.status(404).json({ message: 'Booth not found' });
      if (booth.isBooked) return res.status(400).json({ message: 'Booth already booked' });

      // Mark booth as booked
      booth.isBooked = true;
      await booth.save();

      // Attach booth info to booking
      bookingData.boothId = booth._id;
      bookingData.boothName = booth.name;
      bookingData.boothLocation = booth.location;
    }

    const booking = new Booking(bookingData);
    await booking.save();
    res.status(201).json({ message: 'Booking saved successfully', booking });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

// ➤ Get all bookings
export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 }); // latest first
    res.status(200).json(bookings);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

// ➤ Get bookings by user ID (optional)
export const getBookingsByUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const bookings = await Booking.find({ user: userId }).sort({ createdAt: -1 });
    res.status(200).json(bookings);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

// ➤ Get booking by ID
export const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    res.status(200).json(booking);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

// ➤ Update booking status (admin action)
export const updateBookingStatus = async (req, res) => {
  try {
    const { id } = req.params; // booking ID
    const { status } = req.body; // "approved" / "rejected"

    // Update booking
    const booking = await Booking.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!booking) return res.status(404).json({ message: 'Booking not found' });

    // Update booth status if booth is attached
    if (booking.boothId) {
      await Booth.findByIdAndUpdate(
        booking.boothId,
        { status: status === 'approved' ? 'booked' : status },
        { new: true }
      );
    }

    res.json({ success: true, booking });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
