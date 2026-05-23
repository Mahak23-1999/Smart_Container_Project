const SensorData = require("../models/SensorData");

/* =========================
   1. 📈 CONSUMPTION TREND
   (usage over time)
========================= */
exports.getConsumptionTrend = async (req, res) => {
  try {
    const data = await SensorData.find().sort({ timestamp: 1 });

    const result = data.map(d => ({
      time: d.timestamp,
      usage: d.weight
    }));

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* =========================
   2. 📅 WEEKLY USAGE
========================= */
exports.getWeeklyUsage = async (req, res) => {
  try {
    const data = await SensorData.find();

    const weeklyMap = {};

    data.forEach(d => {
      const date = new Date(d.timestamp);
      const week = getWeekNumber(date);

      weeklyMap[week] = (weeklyMap[week] || 0) + d.weight;
    });

    const result = Object.entries(weeklyMap).map(([week, value]) => ({
      week,
      value
    }));

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* =========================
   3. ⚡ CONSUMPTION RATE
========================= */
exports.getConsumptionRate = async (req, res) => {
  try {
    const data = await SensorData.find().sort({ timestamp: -1 });

    const result = data.map((d, i) => {
      const next = data[i + 1];
      const rate = next ? Math.abs(d.weight - next.weight) : 0;

      return {
        containerId: d.containerId,
        rate
      };
    });

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* =========================
   4. 🚨 PREDICTION (SIMPLE AI)
========================= */
exports.getPrediction = async (req, res) => {
  try {
    const data = await SensorData.find().sort({ timestamp: -1 });

    if (data.length < 2) {
      return res.json({ message: "Not enough data" });
    }

    const latest = data[0];
    const prev = data[1];

    const usageRate = Math.abs(latest.weight - prev.weight);

    const daysLeft =
      usageRate > 0 ? latest.weight / usageRate : 999;

    res.json({
      containerId: latest.containerId,
      daysLeft: Math.round(daysLeft)
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* =========================
   5. 📦 TOP USED PRODUCTS
========================= */
exports.getTopProducts = async (req, res) => {
  try {
    const data = await SensorData.find();

    const map = {};

    data.forEach(d => {
      map[d.containerId] =
        (map[d.containerId] || 0) + d.weight;
    });

    const result = Object.entries(map)
      .map(([containerId, usage]) => ({
        containerId,
        usage
      }))
      .sort((a, b) => b.usage - a.usage);

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* =========================
   HELPER FUNCTION
========================= */
function getWeekNumber(date) {
  const start = new Date(date.getFullYear(), 0, 1);
  const diff = date - start;
  const oneWeek = 1000 * 60 * 60 * 24 * 7;
  return Math.floor(diff / oneWeek) + 1;
}