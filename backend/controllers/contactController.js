const Contact = require("../models/Contact");

exports.getContacts = async (req, res) => {
  const contacts = await Contact.find({ userId: req.user._id }).sort({ contactName: 1 });
  res.json(contacts);
};

exports.addContact = async (req, res) => {
  try {
    const { contactName, contactPhone, relation } = req.body;
    if (!contactName || !contactPhone || !relation) {
      return res.status(400).json({ message: "All contact fields are required" });
    }

    const contact = await Contact.create({
      userId: req.user._id,
      contactName,
      contactPhone,
      relation
    });

    res.status(201).json({ message: "Contact added successfully", contact });
  } catch (error) {
    res.status(500).json({ message: "Could not add contact" });
  }
};

exports.deleteContact = async (req, res) => {
  const contact = await Contact.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
  if (!contact) return res.status(404).json({ message: "Contact not found" });
  res.json({ message: "Contact deleted successfully" });
};
