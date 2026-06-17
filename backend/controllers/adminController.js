const jwt = require("jsonwebtoken");
const User = require("../models/User");
const SOSAlert = require("../models/SOSAlert");
const Report = require("../models/Report");

exports.loginAdmin = (req, res) => {
  const { email, password } = req.body;
  if (email !== process.env.ADMIN_EMAIL || password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ message: "Invalid admin credentials" });
  }

  const token = jwt.sign({ email, role: "admin" }, process.env.JWT_SECRET, { expiresIn: "1d" });
  res.json({ message: "Admin login successful", token });
};

exports.getStats = async (req, res) => {
  const [users, alerts, reports, pendingAlerts] = await Promise.all([
    User.countDocuments(),
    SOSAlert.countDocuments(),
    Report.countDocuments(),
    SOSAlert.countDocuments({ status: "pending" })
  ]);
  res.json({ users, alerts, reports, pendingAlerts });
};

exports.getUsers = async (req, res) => {
  const users = await User.find().select("-password").sort({ createdAt: -1 });
  res.json(users);
};

exports.getAllSOS = async (req, res) => {
  const alerts = await SOSAlert.find().populate("userId", "name email phone").sort({ timestamp: -1 });
  res.json(alerts);
};

exports.resolveSOS = async (req, res) => {
  const alert = await SOSAlert.findByIdAndUpdate(req.params.id, { status: "resolved" }, { new: true });
  if (!alert) return res.status(404).json({ message: "SOS alert not found" });
  res.json({ message: "SOS alert marked as resolved", alert });
};

exports.getAllReports = async (req, res) => {
  const reports = await Report.find().populate("userId", "name email phone").sort({ createdAt: -1 });
  res.json(reports);
};
