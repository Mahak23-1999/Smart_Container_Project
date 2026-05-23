import React from "react";

const PRODUCT_STYLES = {
  Sugar: {
    gradient: "linear-gradient(135deg, #6366f1, #8b5cf6)",
    image: "https://cdn-icons-png.flaticon.com/512/3075/3075977.png"
  },
  Tea: {
    gradient: "linear-gradient(135deg, #ef4444, #f97316)",
    image: "https://cdn-icons-png.flaticon.com/512/1046/1046784.png"
  },
  Salt: {
    gradient: "linear-gradient(135deg, #eab308, #facc15)",
    image: "https://cdn-icons-png.flaticon.com/512/2907/2907253.png"
  },
  Oil: {
    gradient: "linear-gradient(135deg, #06b6d4, #3b82f6)",
    image: "https://cdn-icons-png.flaticon.com/512/2935/2935382.png"
  },
  Coffee: {
    gradient: "linear-gradient(135deg, #22c55e, #84cc16)",
    image: "https://cdn-icons-png.flaticon.com/512/3050/3050153.png"
  },
  Rice: {
    gradient: "linear-gradient(135deg, #f59e0b, #f97316)",
    image: "https://cdn-icons-png.flaticon.com/512/1046/1046857.png"
  }
};

export default function ContainerCard({ data, name, threshold }) {
  const weight = data?.weight || 0;

  const percent = Math.min((weight / 5) * 100, 100);
  const isLow = weight < threshold;

  const style = PRODUCT_STYLES[name] || {
    gradient: "linear-gradient(135deg, #1e293b, #334155)",
    image: ""
  };

  return (
    <div
      className={`card ${isLow ? "low" : ""}`}
      style={{ background: style.gradient }}
    >
      {/* IMAGE */}
      {style.image && (
        <img src={style.image} alt={name} className="card-img" />
      )}

      {/* CONTENT */}
      <div className="card-content">
        <h3>{name}</h3>
        <p className="sub">Smart Container</p>

        {/* BAR */}
        <div className="bar">
          <div
            className="fill"
            style={{ width: `${percent}%` }}
          />
        </div>

        {/* WEIGHT */}
        <h2>{weight.toFixed(2)} kg</h2>

        {isLow && <span className="low-text">Low Stock ⚠</span>}
      </div>

      {/* STYLES */}
      <style>{`
        .card {
          position: relative;
          padding: 20px;
          border-radius: 20px;
          color: white;
          overflow: hidden;
          cursor: pointer;
          backdrop-filter: blur(12px);
          transition: 0.3s;
          min-height: 160px;
        }

        .card:hover {
          transform: translateY(-6px) scale(1.02);
          box-shadow: 0 20px 40px rgba(0,0,0,0.4);
        }

        .card-img {
          position: absolute;
          right: 10px;
          bottom: 10px;
          width: 70px;
          opacity: 0.25;
        }

        .card-content {
          position: relative;
          z-index: 1;
        }

        h3 {
          margin: 0;
          font-size: 18px;
        }

        .sub {
          font-size: 12px;
          opacity: 0.8;
          margin-bottom: 10px;
        }

        .bar {
          height: 6px;
          background: rgba(255,255,255,0.2);
          border-radius: 10px;
          overflow: hidden;
          margin-bottom: 10px;
        }

        .fill {
          height: 100%;
          background: #22c55e;
          transition: width 0.6s ease;
        }

        h2 {
          margin: 0;
          font-size: 20px;
        }

        .low-text {
          font-size: 12px;
          color: #ffe4e6;
        }

        .low {
          box-shadow: 0 0 20px rgba(239,68,68,0.6);
        }
      `}</style>
    </div>
  );
}