const express = require("express");
const { getContacts, addContact, deleteContact } = require("../controllers/contactController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, getContacts);
router.post("/", protect, addContact);
router.delete("/:id", protect, deleteContact);

module.exports = router;
