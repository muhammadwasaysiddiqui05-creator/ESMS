// import Speaker from "../models/Speaker.mjs";

// // CREATE
// export const createSpeaker = async (req, res) => {
//   try {
//     const speaker = await Speaker.create(req.body);
//     res.status(201).json({ success: true, data: speaker });
//   } catch (err) {
//     res.status(400).json({ success: false, message: err.message });
//   }
// };

// // GET ALL
// export const getSpeakers = async (req, res) => {
//   try {
//     const speakers = await Speaker.find().sort({ createdAt: -1 });
//     res.json({ success: true, speakers: speakers });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// // GET SINGLE
// export const getSpeaker = async (req, res) => {
//   try {
//     const speaker = await Speaker.findById(req.params.id);
//     if (!speaker) return res.status(404).json({ success: false, message: "Speaker not found" });

//     res.json({ success: true, data: speaker });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// // UPDATE
// export const updateSpeaker = async (req, res) => {
//   try {
//     const speaker = await Speaker.findByIdAndUpdate(req.params.id, req.body, {
//       new: true,
//       runValidators: true,
//     });

//     if (!speaker) return res.status(404).json({ success: false, message: "Speaker not found" });

//     res.json({ success: true, data: speaker });
//   } catch (err) {
//     res.status(400).json({ success: false, message: err.message });
//   }
// };

// // DELETE
// export const deleteSpeaker = async (req, res) => {
//   try {
//     const speaker = await Speaker.findByIdAndDelete(req.params.id);

//     if (!speaker) return res.status(404).json({ success: false, message: "Speaker not found" });

//     res.json({ success: true, message: "Speaker removed" });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };


import Speaker from "../models/Speaker.mjs";
import mongoose from "mongoose";

// GET ALL
export const getSpeakers = async (req, res) => {
  try {
    const { search } = req.query;
    const filter = {};

    if (search) {
      const regex = new RegExp(search, "i");
      filter.$or = [
        { name: regex },
        { designation: regex },
        { company: regex }
      ];
    }

    const speakers = await Speaker.find(filter).sort({ createdAt: -1 });
    res.json(speakers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET ONE
export const getSpeaker = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id))
      return res.status(400).json({ error: "Invalid ID" });

    const speaker = await Speaker.findById(id);

    if (!speaker)
      return res.status(404).json({ error: "Speaker not found" });

    res.json(speaker);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CREATE
export const createSpeaker = async (req, res) => {
  try {
    const { name, designation, company, photo } = req.body;

    if (!name) return res.status(400).json({ error: "Name is required" });

    const newSpeaker = await Speaker.create({
      name,
      designation,
      company,
      photo,
    });

    res.status(201).json(newSpeaker);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE
export const updateSpeaker = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id))
      return res.status(400).json({ error: "Invalid ID" });

    const updated = await Speaker.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updated)
      return res.status(404).json({ error: "Speaker not found" });

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE
export const deleteSpeaker = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id))
      return res.status(400).json({ error: "Invalid ID" });

    const deleted = await Speaker.findByIdAndDelete(id);

    if (!deleted)
      return res.status(404).json({ error: "Speaker not found" });

    res.json({ success: true, message: "Speaker deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
