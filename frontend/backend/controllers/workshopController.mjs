import Workshop from "../models/Workshop.mjs";

// ================= CREATE WORKSHOP =================
export const createWorkshop = async (req, res) => {
  try {
    const workshop = await Workshop.create(req.body);
    res.status(201).json({ success: true, workshop });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// ================= GET ALL WORKSHOPS =================
export const getWorkshops = async (req, res) => {
  try {
    const workshops = await Workshop.find().sort({ createdAt: -1 });
    res.json({ success: true, workshops });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ================= GET SINGLE WORKSHOP =================
export const getWorkshopById = async (req, res) => {
  try {
    const workshop = await Workshop.findById(req.params.id);
    if (!workshop)
      return res.status(404).json({ success: false, message: "Not found" });

    res.json({ success: true, workshop });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ================= UPDATE WORKSHOP =================
export const updateWorkshop = async (req, res) => {
  try {
    const workshop = await Workshop.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!workshop)
      return res.status(404).json({ success: false, message: "Not found" });

    res.json({ success: true, workshop });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// ================= DELETE WORKSHOP =================
export const deleteWorkshop = async (req, res) => {
  try {
    const workshop = await Workshop.findByIdAndDelete(req.params.id);
    if (!workshop)
      return res.status(404).json({ success: false, message: "Not found" });

    res.json({ success: true, message: "Workshop Deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
