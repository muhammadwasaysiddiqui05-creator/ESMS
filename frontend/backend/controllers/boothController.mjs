// import Booth from "../models/Booth.mjs";

// // CREATE a new booth
// export const createBooth = async (req, res) => {
//   try {
//     const { name, size, elements } = req.body;

//     if (!name || !size) {
//       return res.status(400).json({ success: false, message: "Name and Size are required" });
//     }

//     const booth = new Booth({
//       name,
//       size,
//       elements: elements || [],
//       bookedDates: []
//     });

//     await booth.save();
//     res.status(201).json({ success: true, message: "Booth created successfully", booth });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// // GET all booths
// export const getAllBooths = async (req, res) => {
//   try {
//     const booths = await Booth.find();
//     res.json({ success: true, booths });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// // UPDATE a booth
// export const updateBooth = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { name, size, elements } = req.body;

//     const booth = await Booth.findById(id);
//     if (!booth) return res.status(404).json({ success: false, message: "Booth not found" });

//     booth.name = name || booth.name;
//     booth.size = size || booth.size;
//     booth.elements = elements || booth.elements;

//     await booth.save();
//     res.json({ success: true, message: "Booth updated successfully", booth });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// // DELETE a booth
// export const deleteBooth = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const booth = await Booth.findById(id);
//     if (!booth) return res.status(404).json({ success: false, message: "Booth not found" });

//     await booth.deleteOne();
//     res.json({ success: true, message: "Booth deleted successfully" });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// // BOOK a booth for a specific date
// export const bookBooth = async (req, res) => {
//   try {
//     const { boothId, date } = req.body;

//     const booth = await Booth.findById(boothId);
//     if (!booth) return res.status(404).json({ success: false, message: "Booth not found" });

//     const bookingDate = new Date(date);

//     // Check if booth is already booked on this date
//     const isBooked = booth.bookedDates.some(
//       d => new Date(d).toDateString() === bookingDate.toDateString()
//     );
//     if (isBooked) {
//       return res.status(400).json({ success: false, message: "Booth already booked on this date" });
//     }

//     // Add booking
//     booth.bookedDates.push(bookingDate);
//     await booth.save();

//     res.json({ success: true, message: "Booth booked successfully", booth });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };










// import Booth from "../models/Booth.mjs";

// // CREATE a new booth
// // import Booth from "../models/Booth.js";

// export const createBooth = async (req, res) => {
//   try {
//     const { boothNumber, name, size, elements, amount, bookedDates } = req.body;

//     const existing = await Booth.findOne({ boothNumber });
//     if (existing) return res.status(400).json({ success: false, message: "Booth number already exists!" });

//     const newBooth = new Booth({ boothNumber, name, size, elements, amount, bookedDates });
//     await newBooth.save();

//     res.json({ success: true, booth: newBooth });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// };


// // GET all booths
// export const getAllBooths = async (req, res) => {
//   try {
//     const booths = await Booth.find();
//     res.json({ success: true, booths });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// // UPDATE a booth
// export const updateBooth = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { boothNumber, name, size, elements, amount, bookedDates } = req.body;

//     const updated = await Booth.findByIdAndUpdate(
//       id,
//       { boothNumber, name, size, elements, amount, bookedDates },
//       { new: true }
//     );

//     res.json({ success: true, booth: updated });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// };


// // DELETE a booth
// export const deleteBooth = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const booth = await Booth.findById(id);
//     if (!booth) return res.status(404).json({ success: false, message: "Booth not found" });

//     await booth.deleteOne();
//     res.json({ success: true, message: "Booth deleted successfully" });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// // BOOK a booth for a specific date
// export const bookBooth = async (req, res) => {
//   try {
//     const { boothId, date } = req.body;

//     const booth = await Booth.findById(boothId);
//     if (!booth) return res.status(404).json({ success: false, message: "Booth not found" });

//     const bookingDate = new Date(date);

//     // Check if booth is already booked on this date
//     const isBooked = booth.bookedDates.some(
//       d => new Date(d).toDateString() === bookingDate.toDateString()
//     );
//     if (isBooked) {
//       return res.status(400).json({ success: false, message: "Booth already booked on this date" });
//     }

//     // Add booking
//     booth.bookedDates.push(bookingDate);
//     await booth.save();

//     res.json({ success: true, message: "Booth booked successfully", booth });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };








import Booth from "../models/Booth.mjs";
import Event from "../models/Event.mjs";

/* =====================================================
   CREATE BOOTH
   - Admin: create master booth
   - Exhibitor: request booth for event
===================================================== */
export const createBooth = async (req, res) => {
  try {
    const {
      boothNumber,
      name,
      size,
      elements,
      amount,
      bookedDates,
      eventId
    } = req.body;

    // ================= ADMIN CREATES MASTER BOOTH =================
    if (req.user.role === "admin") {
      const existing = await Booth.findOne({ boothNumber });
      if (existing) {
        return res.status(400).json({
          success: false,
          message: "Booth number already exists"
        });
      }

      const booth = await Booth.create({
        boothNumber,
        name,
        size,
        elements,
        amount,
        bookedDates: bookedDates || [],
        status: "available"
      });

      return res.status(201).json({ success: true, booth });
    }

    // ================= EXHIBITOR REQUESTS BOOTH =================
    if (!eventId) {
      return res.status(400).json({ message: "Event ID is required" });
    }

    const existingRequest = await Booth.findOne({
      event: eventId,
      exhibitor: req.user._id
    });

    if (existingRequest) {
      return res
        .status(400)
        .json({ message: "You already requested a booth for this event" });
    }

    const booth = await Booth.create({
      boothNumber,
      name,
      size,
      event: eventId,
      exhibitor: req.user._id,
      status: "pending"
    });

    res.status(201).json({ success: true, booth });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};


/* =====================================================
   GET BOOTHS
   - Admin: all booths
   - Exhibitor: only own booths
===================================================== */
export const getBooths = async (req, res) => {
  try {
    let booths;

    if (req.user.role === "admin") {
      booths = await Booth.find()
        .populate("exhibitor", "name email")
        .populate("event", "title startDate endDate");
    } else {
      booths = await Booth.find({ exhibitor: req.user._id })
        .populate("event", "title startDate endDate");
    }

    res.json({ success: true, booths });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};


/* =====================================================
   GET SINGLE BOOTH
===================================================== */
export const getBoothById = async (req, res) => {
  try {
    const booth = await Booth.findById(req.params.id)
      .populate("exhibitor", "name email")
      .populate("event", "title startDate endDate");

    if (!booth) {
      return res.status(404).json({ message: "Booth not found" });
    }

    if (
      req.user.role !== "admin" &&
      booth.exhibitor &&
      booth.exhibitor._id.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({ message: "Access denied" });
    }

    res.json({ success: true, booth });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};


/* =====================================================
   UPDATE BOOTH (Admin)
===================================================== */
export const updateBooth = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      boothNumber,
      name,
      size,
      elements,
      amount,
      bookedDates
    } = req.body;

    const updated = await Booth.findByIdAndUpdate(
      id,
      { boothNumber, name, size, elements, amount, bookedDates },
      { new: true }
    );

    res.json({ success: true, booth: updated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};


/* =====================================================
   DELETE BOOTH (Admin)
===================================================== */
export const deleteBooth = async (req, res) => {
  try {
    const booth = await Booth.findById(req.params.id);
    if (!booth) {
      return res.status(404).json({ success: false, message: "Booth not found" });
    }

    await booth.deleteOne();
    res.json({ success: true, message: "Booth deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};


/* =====================================================
   APPROVE / REJECT BOOTH (Admin)
===================================================== */
export const updateBoothStatus = async (req, res) => {
  try {
    const { status, eventId } = req.body;

    const booth = await Booth.findById(req.params.id);
    if (!booth) {
      return res.status(404).json({ message: "Booth not found" });
    }

    if (status) booth.status = status;

    if (eventId) {
      booth.event = eventId;

      const event = await Event.findById(eventId);
      if (event && !event.booths.includes(booth._id)) {
        event.booths.push(booth._id);
        await event.save();
      }
    }

    await booth.save();
    res.json({ success: true, booth });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};


/* =====================================================
   BOOK BOOTH (DATE BASED)
===================================================== */
export const bookBooth = async (req, res) => {
  try {
    const { boothId, date } = req.body;

    const booth = await Booth.findById(boothId);
    if (!booth) {
      return res.status(404).json({ success: false, message: "Booth not found" });
    }

    const bookingDate = new Date(date);

    const alreadyBooked = booth.bookedDates.some(
      d => new Date(d).toDateString() === bookingDate.toDateString()
    );

    if (alreadyBooked) {
      return res.status(400).json({
        success: false,
        message: "Booth already booked on this date"
      });
    }

    booth.bookedDates.push(bookingDate);
    await booth.save();

    res.json({
      success: true,
      message: "Booth booked successfully",
      booth
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
