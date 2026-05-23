import {
  PieChart,
  Pie,
  Tooltip,
  Cell,
  ResponsiveContainer
} from "recharts";

export default function TopProducts({ data }) {
  return (
    <div>
      <h2>📦 Top Products</h2>

      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie data={data} dataKey="usage" nameKey="containerId" outerRadius={80}>
            {data.map((entry, index) => (
              <Cell key={index} fill="#f59e0b" />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}