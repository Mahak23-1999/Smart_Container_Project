import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

export default function ConsumptionTrend({ data }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <h2>📈 Consumption Trend</h2>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="usage" stroke="#38bdf8" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}