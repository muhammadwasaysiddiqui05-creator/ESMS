import Category from "../models/EventCategory.mjs"; // updated model name

// POST - Create Category
export const createCategory = async (req, res) => {
  try {
    const { title, subtitle, image, description, venue, date, speakers } = req.body;

    const category = await Category.create({
      title,
      subtitle,
      image,
      description,
      venue,
      date,
      speakers, // array of strings
    });

    res.status(201).json({
      success: true,
      category,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET - All Categories
export const getCategories = async (req, res) => {
  try {
    const categories = await Category.find();
    res.status(200).json({ success: true, categories });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET - Single Category by ID
export const getCategoryById = async (req, res) => {
  try {
    const { id } = req.params;
    const category = await Category.findById(id);
    if (!category)
      return res.status(404).json({ success: false, message: "Category not found" });

    res.status(200).json({ success: true, category });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// PUT - Update Category
export const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, subtitle, image, description, venue, date, speakers } = req.body;

    const updated = await Category.findByIdAndUpdate(
      id,
      { title, subtitle, image, description, venue, date, speakers },
      { new: true }
    );

    res.status(200).json({ success: true, updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// DELETE - Remove Category
export const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    await Category.findByIdAndDelete(id);

    res.status(200).json({ success: true, message: "Category deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
