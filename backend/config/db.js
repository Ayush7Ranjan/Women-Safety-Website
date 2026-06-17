const mongoose = require("mongoose");

// Connect backend to MongoDB. The connection string comes from .env.
async function connectDB() {
  try {
    const connection = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB connected: ${connection.connection.host}`);
  } catch (error) {
    console.error(`MongoDB error: ${error.message}`);
    process.exit(1);
  }
}

module.exports = connectDB;
