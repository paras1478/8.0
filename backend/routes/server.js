// server.js
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const routes = require("./routes"); // Router Folder

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Connect to MongoDB once
mongoose
  .connect("mongodb+srv://pankaj147878:pankaj%40123@cluster0.6svuivj.mongodb.net/myDatabase")
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

// ✅ All API routes
app.use("/api/v1", routes);

const PORT = 3000;
app.listen(PORT, () => console.log(`🚀 Backend running on port ${PORT}`));
