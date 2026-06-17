const Report = require("../models/Report");

exports.createReport = async (req, res) => {
  try {
    const { location, description, latitude, longitude } = req.body;
    if (!location || !description || latitude === undefined || longitude === undefined) {
      return res.status(400).json({ message: "All report fields are required" });
    }

    const report = await Report.create({
      userId: req.user._id,
      location,
      description,
      latitude,
      longitude
    });

    res.status(201).json({ message: "Unsafe area reported successfully", report });
  } catch (error) {
    res.status(500).json({ message: "Could not submit report" });
  }
};

exports.getMyReports = async (req, res) => {
  const reports = await Report.find({ userId: req.user._id }).sort({ createdAt: -1 });
  res.json(reports);
};
