const SOSAlert = require("../models/SOSAlert");

exports.createSOS = async (req, res) => {
  try {
    const { latitude, longitude, address } = req.body;
    if (latitude === undefined || longitude === undefined) {
      return res.status(400).json({ message: "Location is required" });
    }

    const alert = await SOSAlert.create({
      userId: req.user._id,
      latitude,
      longitude,
      address: address || "Captured from browser location"
    });

    res.status(201).json({ message: "SOS alert sent successfully.", alert });
  } catch (error) {
    res.status(500).json({ message: "Could not send SOS alert" });
  }
};

exports.getMySOS = async (req, res) => {
  const alerts = await SOSAlert.find({ userId: req.user._id }).sort({ timestamp: -1 });
  res.json(alerts);
};
