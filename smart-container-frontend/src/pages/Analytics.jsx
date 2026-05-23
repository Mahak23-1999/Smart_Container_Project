import { useEffect, useState } from "react";
import {
  getTrend,
  getWeekly,
  getTop,
  getRate,
  getPrediction
} from "../services/analyticsAPI";

import ConsumptionTrend from "../components/charts/ConsumptionTrendChart";
import WeeklyUsage from "../components/charts/WeeklyUsageChart";
import TopProducts from "../components/charts/TopProductsChart";
import ConsumptionRate from "../components/charts/ConsumptionRateChart";
import PredictionCard from "../components/charts/PredictionCard";

export default function Analytics() {
  const [trend, setTrend] = useState([]);
  const [weekly, setWeekly] = useState([]);
  const [top, setTop] = useState([]);
  const [rate, setRate] = useState([]);
  const [prediction, setPrediction] = useState(null);

  useEffect(() => {
    getTrend().then(res => setTrend(res.data));
    getWeekly().then(res => setWeekly(res.data));
    getTop().then(res => setTop(res.data));
    getRate().then(res => setRate(res.data));
    getPrediction().then(res => setPrediction(res.data));
  }, []);

  return (
    <div style={{ padding: "20px", background: "#0f172a", color: "white" }}>
      
      <h1>📊 NeuroShelf Analytics Dashboard</h1>

      {/* TOP BIG CHART */}
      <ConsumptionTrend data={trend} />

      {/* 2 COLUMN GRID */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
        <WeeklyUsage data={weekly} />
        <TopProducts data={top} />
      </div>

      {/* BOTTOM SECTION */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
        <ConsumptionRate data={rate} />
        <PredictionCard data={prediction} />
      </div>

    </div>
  );
}