const express = require("express");
const { createSOS, getMySOS } = require("../controllers/sosController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, createSOS);
router.get("/mine", protect, getMySOS);

module.exports = router;
