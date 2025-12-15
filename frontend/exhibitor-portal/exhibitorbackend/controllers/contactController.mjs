// import Contact from "../models/Contact.mjs";

// // Add a new contact message
// export const addContact = async (req, res) => {
//   const { name, email, message } = req.body;

//   if (!name || !email || !message) {
//     return res.status(400).json({ message: "All fields are required." });
//   }

//   try {
//     const newContact = new Contact({ name, email, message });
//     await newContact.save();
//     res.status(201).json({ message: "Message sent successfully!", contact: newContact });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Server error." });
//   }
// };

// // Optional: Get all messages (for admin)
// export const getContacts = async (req, res) => {
//   try {
//     const contacts = await Contact.find().sort({ createdAt: -1 });
//     res.status(200).json(contacts);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Server error." });
//   }
// };





import Contact from "../models/Contact.mjs";

// Add a new contact message
export const addContact = async (req, res) => {
  const { name, email, message, subject } = req.body;

  if (!name || !email || !message || !subject) {
    return res.status(400).json({ success: false, message: "All fields are required." });
  }

  try {
    const newContact = new Contact({ name, email, message, subject });
    await newContact.save();
    res.status(201).json({ success: true, message: "Message sent successfully!", contact: newContact });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error." });
  }
};

// Get all messages (for admin)
export const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, contacts });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error." });
  }
};

// Delete a contact (for admin)
export const deleteContact = async (req, res) => {
  const { id } = req.params;

  try {
    const deleted = await Contact.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ success: false, message: "Contact not found" });

    res.status(200).json({ success: true, message: "Contact deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error." });
  }
};
