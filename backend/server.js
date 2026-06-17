const path = require("path");
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config({ path: path.join(__dirname, "../.env") });

if (!process.env.MONGO_URI) {
  console.error("Missing .env file. Copy .env.example to .env and update values.");
  process.exit(1);
}

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

const rootDir = path.join(__dirname, "..");
app.use(express.static(rootDir));
app.use("/pages", express.static(path.join(rootDir, "pages")));

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/contacts", require("./routes/contactRoutes"));
app.use("/api/sos", require("./routes/sosRoutes"));
app.use("/api/reports", require("./routes/reportRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));

app.get("/", (req, res) => {
  res.sendFile(path.join(rootDir, "index.html"));
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Suraksha running at http://localhost:${PORT}`);
});
