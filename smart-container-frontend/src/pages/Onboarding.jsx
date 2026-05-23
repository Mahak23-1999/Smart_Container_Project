import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Onboarding({ setUser }) {
  const [selected, setSelected] = useState("");
  const [botMessage, setBotMessage] = useState("");
  const [showBot, setShowBot] = useState(true);
  const [mute, setMute] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const domains = [
    {
      name: "Healthcare",
      icon: "🏥",
      desc: "Medicine tracking, expiry alerts & hospital inventory management.",
      color: "linear-gradient(135deg,#3b82f6,#6366f1)"
    },
    {
      name: "Smart Kitchen",
      icon: "🍳",
      desc: "Food stock tracking, smart alerts & kitchen inventory control.",
      color: "linear-gradient(135deg,#16a34a,#22c55e)"
    },
    {
      name: "Retail",
      icon: "🛒",
      desc: "Product stock analytics, sales tracking & optimization.",
      color: "linear-gradient(135deg,#f97316,#fb923c)"
    },
    {
      name: "Ration System",
      icon: "📦",
      desc: "Government stock tracking & smart distribution system.",
      color: "linear-gradient(135deg,#7c3aed,#a855f7)"
    }
  ];

  const speak = (text) => {
    if (mute) return;
    window.speechSynthesis.cancel();
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-US";
    speech.rate = 1;
    speech.pitch = 1;
    window.speechSynthesis.speak(speech);
  };

  useEffect(() => {
    const msg = "Hi, I’m Neuro! Please select your domain to continue.";
    setBotMessage(msg);
    speak(msg);
  }, []);

  const handleContinue = () => {
    if (loading) return;
    setLoading(true);

    if (!selected) {
      const msg = "Please select a domain before continuing";
      setBotMessage(msg);
      speak(msg);
      setLoading(false);
      return;
    }

    const msg = "Great choice! Loading your dashboard";
    setBotMessage(msg);
    speak(msg);

    const existingUser = JSON.parse(localStorage.getItem("user") || "{}");

    const updatedUser = {
      ...existingUser,
      domain: selected
    };

    // ✅ IMPORTANT FIX (this connects dashboard)
    localStorage.setItem("domain", selected);

    localStorage.setItem("user", JSON.stringify(updatedUser));
    setUser(updatedUser);

    setTimeout(() => {
      navigate("/dashboard");
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="page">

      <div className="grid"></div>
      <div className="glow"></div>

      <div className="header">
        <h1>Select Your Domain</h1>
        <p>Choose the domain you want to manage</p>
      </div>

      <div className="gridBox">
        {domains.map((d) => (
          <div
            key={d.name}
            className={`card ${selected === d.name ? "active" : ""}`}
            style={{ background: d.color }}
            onClick={() => {
              setSelected(d.name);
              const msg = `${d.name} selected. Click continue.`;
              setBotMessage(msg);
              speak(msg);
            }}
            onMouseEnter={() =>
              setBotMessage(`💡 ${d.name}: ${d.desc}`)
            }
            onMouseLeave={() =>
              setBotMessage("👆 Select a domain to continue.")
            }
          >
            <div className="icon">{d.icon}</div>
            <h3>{d.name}</h3>
            <p>{d.desc}</p>
            <span className="select">Select →</span>
          </div>
        ))}
      </div>

      <button onClick={handleContinue} disabled={loading}>
        {loading ? "Loading..." : "Continue"}
      </button>

      {showBot && (
        <div className="bot">
          <div className="botMessage">{botMessage}</div>

          <div className="botControls">
            <span onClick={() => setMute(!mute)}>
              {mute ? "🔇" : "🔊"}
            </span>
            <span onClick={() => setShowBot(false)}>❌</span>
          </div>

          <div className="botIcon">🤖</div>
        </div>
      )}

      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: "Inter", sans-serif;
        }

        .page {
          min-height: 100vh;
          background: linear-gradient(135deg, #0a0f2c, #121c4d);
          color: white;
          text-align: center;
          padding: 60px 20px;
          position: relative;
          overflow: hidden;
        }

        .grid {
          position: absolute;
          width: 100%;
          height: 100%;
          background-image:
            linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px);
          background-size: 40px 40px;
          z-index: 0;
        }

        .glow {
          position: absolute;
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(0,255,200,0.15), transparent);
          top: -100px;
          right: -100px;
        }

        .header {
          margin-bottom: 40px;
          position: relative;
          z-index: 1;
        }

        .header h1 {
          font-size: 36px;
        }

        .header p {
          color: #ccc;
          margin-top: 10px;
        }

        .gridBox {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 25px;
          max-width: 900px;
          margin: auto;
          position: relative;
          z-index: 1;
        }

        .card {
          padding: 25px;
          border-radius: 16px;
          cursor: pointer;
          transition: 0.3s;
          text-align: left;
          color: white;
          box-shadow: 0 10px 30px rgba(0,0,0,0.4);
        }

        .card:hover {
          transform: translateY(-6px) scale(1.02);
        }

        .card.active {
          outline: 3px solid white;
          transform: scale(1.05);
        }

        .icon {
          font-size: 30px;
          margin-bottom: 10px;
        }

        .card h3 {
          margin-bottom: 10px;
        }

        .card p {
          font-size: 13px;
          opacity: 0.9;
          margin-bottom: 10px;
        }

        .select {
          font-size: 13px;
          font-weight: bold;
        }

        button {
          margin-top: 40px;
          padding: 14px 30px;
          border-radius: 10px;
          border: none;
          background: linear-gradient(45deg,#6a5cff,#9f7bff);
          color: white;
          font-weight: bold;
          cursor: pointer;
          transition: 0.3s;
          position: relative;
          z-index: 1;
        }

        button:hover {
          transform: scale(1.05);
          box-shadow: 0 10px 30px rgba(106,92,255,0.5);
        }

        button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .bot {
          position: fixed;
          bottom: 20px;
          right: 20px;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          z-index: 1000;
        }

        .botMessage {
          background: #1a245a;
          padding: 12px 18px;
          border-radius: 12px;
          margin-bottom: 8px;
          font-size: 15px;
          max-width: 240px;
          box-shadow: 0 5px 20px rgba(0,0,0,0.4);
        }

        .botIcon {
          font-size: 50px;
          cursor: pointer;
        }

        .botControls {
          display: flex;
          gap: 10px;
          margin-bottom: 5px;
          font-size: 18px;
          cursor: pointer;
        }
      `}</style>
    </div>
  );
}