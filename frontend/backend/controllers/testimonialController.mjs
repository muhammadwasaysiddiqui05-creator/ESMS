import Testimonial from "../models/Testimonial.mjs";

// ======================= GET ALL =======================

export const getTestimonials = async (req, res) => {
  try {
    const testimonials = await Testimonial.find();
    res.json({ success: true, testimonials });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ======================= CREATE =======================

export const createTestimonial = async (req, res) => {
  try {
    const { name, role, text, avatar } = req.body;

    const newTestimonial = await Testimonial.create({
      name,
      role,
      text,
      avatar,
    });

    res.json({ success: true, testimonial: newTestimonial });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ======================= UPDATE =======================

export const updateTestimonial = async (req, res) => {
  try {
    const { id } = req.params;

    const updated = await Testimonial.findByIdAndUpdate(id, req.body, {
      new: true,
    });

    if (!updated)
      return res
        .status(404)
        .json({ success: false, message: "Testimonial not found" });

    res.json({ success: true, testimonial: updated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ======================= DELETE =======================

export const deleteTestimonial = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Testimonial.findByIdAndDelete(id);

    if (!deleted)
      return res
        .status(404)
        .json({ success: false, message: "Testimonial not found" });

    res.json({ success: true, message: "Testimonial deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
