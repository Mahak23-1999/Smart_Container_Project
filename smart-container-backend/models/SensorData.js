const mongoose = require("mongoose");

const SensorDataSchema = new mongoose.Schema({
  containerId: {
    type: Number,
    required: true
  },
  weight: {
    type: Number,
    required: true
  },
  timestamp: {
    type: Date,
    default: Date.now   // ✅ THIS is what you asked about
  }
});

module.exports = mongoose.model("SensorData", SensorDataSchema);