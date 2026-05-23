require("dotenv").config();
console.log("ENV LOADED MONGO_URI =", process.env.MONGO_URI ? "YES" : "NO");

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const analyticsRoutes = require("./routes/analyticsRoutes");
const SensorData = require("./models/SensorData");

const app = express();

/* =========================
   MIDDLEWARE
========================= */
app.use(cors());
app.use(express.json());

/* =========================
   ROUTES
========================= */

// Analytics routes
app.use("/api/analytics", analyticsRoutes);

/* =========================
   MONGODB CONNECTION
========================= */
mongoose.connect(process.env.MONGO_URI, {
  serverSelectionTimeoutMS: 10000,
  family: 4
})
.then(() => {
  console.log("MongoDB Connected ✅");
})
.catch((err) => {
  console.log("❌ MongoDB Connection Failed");
  console.log(err.message);
});

/* =========================
   BASIC ROUTES
========================= */

// Health check
app.get("/", (req, res) => {
  res.send("Server running 🚀");
});

/* =========================
   SENSOR DATA ROUTES
========================= */

// 🔥 ESP32 will send data here
app.post("/api/data", async (req, res) => {
  try {
    const { containerId, weight } = req.body;

    if (!containerId || weight === undefined) {
      return res.status(400).json({ error: "Missing data" });
    }

    const newData = new SensorData({
      containerId,
      weight
    });

    await newData.save();

    console.log("Real IoT Data 📡", newData);

    res.status(200).json({ message: "Data saved successfully" });
  } catch (err) {
    console.error("Error saving data:", err.message);
    res.status(500).json({ error: "Error saving data" });
  }
});

// GET all IoT data (frontend will use this)
app.get("/containers", async (req, res) => {
  try {
    const data = await SensorData.find().sort({ timestamp: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
app.get("/api/latest", async (req, res) => {
  try {
    const latest = await SensorData.findOne().sort({ timestamp: -1 });
    res.json(latest);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* =========================
   TEMP IN-MEMORY CONTAINERS
   (Optional - can remove later)
========================= */

let containers = [];

// Create container manually (optional)
app.post("/containers", (req, res) => {
  const newId =
    containers.length > 0
      ? Math.max(...containers.map(c => c.id)) + 1
      : 1;

  const newContainer = {
    id: newId,
    weight: (Math.random() * 4 + 1).toFixed(2)
  };

  containers.push(newContainer);

  console.log(`Added Container ${newId} 📦`);

  res.status(201).json(newContainer);
});

/* =========================
   ❌ DISABLED FAKE DATA (IMPORTANT)
========================= */

// COMMENTED to avoid mixing real + fake data
/*
setInterval(async () => {
  try {
    const containerId = Math.floor(Math.random() * 3) + 1;

    const newData = new SensorData({
      containerId,
      weight: Number((Math.random() * 5).toFixed(2))
    });

    await newData.save();

    console.log("IoT Data Saved 📡", newData);
  } catch (err) {
    console.log("Sensor Error:", err.message);
  }
}, 3000);
*/

/* =========================
   START SERVER
========================= */

const PORT = process.env.PORT || 5000;

app.listen(5000, "0.0.0.0", () => {
  console.log("Server running on port 5000");
});