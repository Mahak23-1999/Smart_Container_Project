const express = require("express");
const router = express.Router();

const analytics = require("../controllers/analyticsController");

/* =========================
   ANALYTICS ROUTES
========================= */

router.get("/trend", analytics.getConsumptionTrend);
router.get("/weekly", analytics.getWeeklyUsage);
router.get("/rate", analytics.getConsumptionRate);
router.get("/predict", analytics.getPrediction);
router.get("/top", analytics.getTopProducts);

module.exports = router;