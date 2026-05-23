import { motion } from "framer-motion";

export default function Sidebar({ user, setUser }) {
  return (
    <motion.div
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="sidebar"
    >
      <div className="logo">
        🧠 SMART STORE
      </div>

      <div className="userBox">
        <p>Welcome</p>
        <h3>{user.name}</h3>
      </div>

      <div className="menu">
        <p>📦 Dashboard</p>
        <p>📊 Analytics</p>
        <p>🛒 Smart Cart</p>
        <p>⚙ Settings</p>
      </div>

      <button
        className="logoutBtn"
        onClick={() => {
          localStorage.removeItem("user");
          setUser(null);
        }}
      >
        Logout
      </button>
    </motion.div>
  );
}