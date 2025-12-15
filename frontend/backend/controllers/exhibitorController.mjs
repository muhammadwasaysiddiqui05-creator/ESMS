import Exhibitor from "../models/Exhibitor.mjs";

// Get all exhibitors
const allExhibitors = async (req, res) => {
  try {
    const data = await Exhibitor.find().sort({ createdAt: -1 });
    return res.status(200).json({ message: "All Exhibitors", exhibitors: data });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: err.message });
  }
};


// Get a single exhibitor by ID
const singleExhibitor = async (req, res) => {
  try {
    const { id } = req.params;
    const exhibitor = await Exhibitor.findById(id);

    if (!exhibitor) {
      return res.status(404).json({ message: "Exhibitor not found ❌" });
    }

    return res.status(200).json({ message: "Exhibitor found", exhibitor });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: err.message });
  }
};

// Add a new exhibitor
const addExhibitor = async (req, res) => {
  try {
    const { company, contact, email, booth, products } = req.body;

    if (!company || !contact || !email) {
      return res.status(400).json({ message: "Company, Contact, and Email are required!" });
    }

    const exists = await Exhibitor.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const newExhibitor = new Exhibitor({
      company,
      contact,
      email,
      booth,
      products,
    });

    const savedExhibitor = await newExhibitor.save();

    return res.status(201).json({ message: "Exhibitor added successfully", exhibitor: savedExhibitor });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: err.message });
  }
};

// Edit an exhibitor
const editExhibitor = async (req, res) => {
  try {
    const { id } = req.params;
    const payload = req.body;

    const exhibitor = await Exhibitor.findById(id);
    if (!exhibitor) {
      return res.status(404).json({ message: "Exhibitor not found" });
    }

    const allowedFields = ["company", "contact", "email", "booth", "products"];
    allowedFields.forEach((field) => {
      if (payload[field] !== undefined) exhibitor[field] = payload[field];
    });

    const updatedExhibitor = await exhibitor.save();
    return res.status(200).json({ message: "Exhibitor updated successfully", exhibitor: updatedExhibitor });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: err.message });
  }
};

// Delete an exhibitor
const deleteExhibitor = async (req, res) => {
  try {
    const { id } = req.params;
    const exhibitor = await Exhibitor.findByIdAndDelete(id);

    if (!exhibitor) {
      return res.status(404).json({ message: "Exhibitor not found ❌" });
    }

    return res.status(200).json({ message: "Exhibitor deleted successfully", exhibitor });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: err.message });
  }
};

export default {
  allExhibitors,
  singleExhibitor,
  addExhibitor,
  editExhibitor,
  deleteExhibitor,
};
