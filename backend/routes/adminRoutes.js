const express = require("express");
const {
  loginAdmin,
  getStats,
  getUsers,
  getAllSOS,
  resolveSOS,
  getAllReports
} = require("../controllers/adminController");
const { protectAdmin } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/login", loginAdmin);
router.get("/stats", protectAdmin, getStats);
router.get("/users", protectAdmin, getUsers);
router.get("/sos-alerts", protectAdmin, getAllSOS);
router.patch("/sos-alerts/:id/resolve", protectAdmin, resolveSOS);
router.get("/reports", protectAdmin, getAllReports);

module.exports = router;
