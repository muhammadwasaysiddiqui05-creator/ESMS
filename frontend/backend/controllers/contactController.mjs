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

// Get a single message by ID
export const getContactById = async (req, res) => {
  const { id } = req.params;

  try {
    const contact = await Contact.findById(id);
    if (!contact) return res.status(404).json({ success: false, message: "Contact not found" });

    res.status(200).json({ success: true, contact });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error." });
  }
};

// Update a contact message by ID
// export const updateContact = async (req, res) => {
//   const { id } = req.params;
//   const { name, email, message, subject } = req.body;

//   try {
//     const updated = await Contact.findByIdAndUpdate(
//       id,
//       { name, email, message, subject },
//       { new: true }
//     );

//     if (!updated) return res.status(404).json({ success: false, message: "Contact not found" });

//     res.status(200).json({ success: true, message: "Contact updated successfully", contact: updated });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ success: false, message: "Server error." });
//   }
// };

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
