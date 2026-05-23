export default function PredictionCard({ data }) {
  return (
    <div style={{ background: "#1e293b", padding: "20px" }}>
      <h2>🚨 Prediction</h2>

      {data ? (
        <h1>
          Container {data.containerId} will last ~ {data.daysLeft} days
        </h1>
      ) : (
        <p>No data</p>
      )}
    </div>
  );
}