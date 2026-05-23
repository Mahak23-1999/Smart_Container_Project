import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login({ setUser }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!username || !password) {
      alert("Enter credentials");
      return;
    }

    const userData = { username: username };

localStorage.setItem("user", JSON.stringify(userData));
setUser(userData);   // 🔥 THIS IS MISSING IN MOST CASES
navigate("/onboarding");
  };

  return (
    <div className="page">

      {/* 🔥 GRID + GLOW BACKGROUND */}
      <div className="grid"></div>
      <div className="glow"></div>

      {/* BRAND */}
      <div className="branding">
        <h1>NEUROSHELF</h1>
        <p>Smart Inventory, Powered by IoT</p>
      </div>

      {/* LOGIN CARD */}
      <div className="card">
        <h2>Login</h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Login</button>

        <div className="extra">
          <span onClick={() => navigate("/signup")}>
            Create Account
          </span>
        </div>
      </div>

      {/* STYLES */}
      <style>{`

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: "Inter", sans-serif;
        }

        .page {
          height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          background: linear-gradient(135deg, #0a0f2c, #121c4d);
          color: white;
          position: relative;
          overflow: hidden;
        }

        /* 🔥 GRID BACKGROUND */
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
          z-index: 0;
        }

        /* BRAND */
        .branding {
          text-align: center;
          margin-bottom: 25px;
          z-index: 1;
        }

        .branding h1 {
          font-size: 40px;
          font-weight: 700;
          color: #7fd3ff;
        }

        .branding p {
          font-size: 14px;
          color: #ccc;
        }

        /* CARD */
        .card {
          width: 350px;
          padding: 30px;
          border-radius: 20px;
          background: rgba(255,255,255,0.08);
          backdrop-filter: blur(20px);
          box-shadow: 0 10px 40px rgba(0,0,0,0.4);
          text-align: center;
          transition: 0.4s ease;
          z-index: 1;
        }

        .card:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 60px rgba(0,0,0,0.6);
        }

        .card h2 {
          margin-bottom: 20px;
        }

        .card input {
          width: 100%;
          padding: 12px;
          margin-bottom: 15px;
          border-radius: 10px;
          border: none;
          outline: none;
          background: rgba(255,255,255,0.1);
          color: white;
        }

        .card input::placeholder {
          color: #aaa;
        }

        .card input:focus {
          box-shadow: 0 0 0 2px #38bdf8;
        }

        .card button {
          width: 100%;
          padding: 12px;
          border: none;
          border-radius: 10px;
          background: linear-gradient(45deg,#6a5cff,#9f7bff);
          color: white;
          font-weight: bold;
          cursor: pointer;
          transition: 0.3s ease;
        }

        .card button:hover {
          transform: scale(1.05);
          box-shadow: 0 10px 25px rgba(106,92,255,0.5);
        }

        .extra {
          margin-top: 12px;
          font-size: 13px;
        }

        .extra span {
          color: #38bdf8;
          cursor: pointer;
        }

        /* MOBILE */
        @media(max-width:768px){
          .card {
            width: 90%;
          }
        }

      `}</style>
    </div>
  );
}