const mongoose = require("mongoose");

const sosAlertSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  latitude: { type: Number, required: true },
  longitude: { type: Number, required: true },
  address: { type: String, default: "Captured from browser location" },
  timestamp: { type: Date, default: Date.now },
  status: { type: String, enum: ["pending", "resolved"], default: "pending" }
});

module.exports = mongoose.model("SOSAlert", sosAlertSchema);
