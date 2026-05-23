import { motion } from "framer-motion";

export default function Header({ containers }) {
  const low = containers.filter(c => c.weight < 1.5);

  return (
    <motion.div
      className="header"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div>
        <h2>Smart Inventory Dashboard</h2>
        <p>Live container monitoring system</p>
      </div>

      <div className="statusBar">
        <span>📦 Total: {containers.length}</span>
        <span className="danger">⚠ Low: {low.length}</span>
        <span className="ok">🟢 Live</span>
      </div>
    </motion.div>
  );
}