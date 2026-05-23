export default function ConsumptionRate({ data }) {
  return (
    <div>
      <h2>⚡ Consumption Rate</h2>

      {data?.map((item, i) => (
        <div key={i} style={{ padding: "10px", background: "#1e293b", margin: "5px 0" }}>
          Container {item.containerId} → {item.rate} units
        </div>
      ))}
    </div>
  );
}