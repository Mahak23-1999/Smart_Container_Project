import { useEffect, useState, useRef } from "react";
import {
  LayoutDashboard,
  Settings,
  LogOut,
  ShoppingCart,
  PlusCircle,
  Bell,
  BarChart2,
  Activity,
  Package,
  X,
  ChevronRight,
  User,
  Shield,
  Sliders,
  HelpCircle,
  Info,
  Trash2,
  RefreshCw,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Moon,
  Sun,
  Minus
} from "lucide-react";

/* ─────────────────────────────────────────
   DOMAIN CONFIG
───────────────────────────────────────── */
const DOMAIN_CONFIG = {
  Healthcare: {
    products: {
      1: { name: "Paracetamol", type: "Tablet", icon: "💊" },
      2: { name: "Syringes", type: "Injection", icon: "💉" },
      3: { name: "Glucose", type: "IV Fluid", icon: "🧪" },
      4: { name: "Bandages", type: "First Aid", icon: "🩹" },
      5: { name: "Medicines", type: "General", icon: "🏥" }
    },
    accent: "#6366f1",
    accentRgb: "99,102,241",
    img: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&q=80&auto=format&fit=crop",
    sideImg: "https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=400&q=80&auto=format&fit=crop",
    bg: "linear-gradient(135deg,#0f1729,#1a2744,#0f2027)",
    tagline: "Secure • Compliant • Reliable"
  },
  "Smart Kitchen": {
    products: {
      1: { name: "Sugar", type: "Sweetener", icon: "🍚" },
      2: { name: "Tea", type: "Beverage", icon: "🍵" },
      3: { name: "Salt", type: "Seasoning", icon: "🧂" },
      4: { name: "Flour", type: "Baking", icon: "🌾" },
      5: { name: "Rice", type: "Grain", icon: "🍙" },
      6: { name: "Oil", type: "Cooking", icon: "🛢️" }
    },
    accent: "#16c784",
    accentRgb: "22,199,132",
    img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80&auto=format&fit=crop",
    sideImg: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80&auto=format&fit=crop",
    bg: "linear-gradient(135deg,#0b1f12,#142d1f,#0d2018)",
    tagline: "Fresh • Smart • Efficient"
  },
  Retail: {
    products: {
      1: { name: "Shampoo", type: "Personal Care", icon: "🧴" },
      2: { name: "Soap", type: "Hygiene", icon: "🧼" },
      3: { name: "Snacks", type: "Food", icon: "🍟" },
      4: { name: "Drinks", type: "Beverage", icon: "🥤" },
      5: { name: "Biscuits", type: "Snack", icon: "🍪" }
    },
    accent: "#f97316",
    accentRgb: "249,115,22",
    img: "https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?w=800&q=80&auto=format&fit=crop",
    sideImg: "https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?w=400&q=80&auto=format&fit=crop",
    bg: "linear-gradient(135deg,#1a1008,#2a1c0f,#1f1408)",
    tagline: "Stocked • Tracked • Optimized"
  },
  "Ration System": {
    products: {
      1: { name: "Wheat", type: "Grain", icon: "🌾" },
      2: { name: "Rice", type: "Grain", icon: "🍚" },
      3: { name: "Sugar", type: "Sweetener", icon: "🍬" },
      4: { name: "Oil", type: "Cooking", icon: "🛢️" },
      5: { name: "Dal", type: "Pulse", icon: "🫘" }
    },
    accent: "#a78bfa",
    accentRgb: "167,139,250",
    img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80&auto=format&fit=crop",
    sideImg: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&q=80&auto=format&fit=crop",
    bg: "linear-gradient(135deg,#0f0c1a,#1a1530,#12102a)",
    tagline: "Fair • Monitored • Distributed"
  }
};

/* ─────────────────────────────────────────
   STAT CARD COMPONENT
───────────────────────────────────────── */
const StatCard = ({ label, value, icon: Icon, color, sub }) => (
  <div style={{
    background: "rgba(255,255,255,0.055)",
    border: `1px solid rgba(${color},0.25)`,
    borderRadius: "16px",
    padding: "20px",
    backdropFilter: "blur(12px)",
    display: "flex",
    alignItems: "center",
    gap: "16px",
    boxShadow: `0 4px 20px rgba(${color},0.12)`,
    transition: "transform 0.2s",
    cursor: "default",
  }}
    onMouseEnter={e => e.currentTarget.style.transform = "translateY(-3px)"}
    onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
  >
    <div style={{
      width: "52px", height: "52px", borderRadius: "14px",
      background: `rgba(${color},0.18)`,
      display: "flex", alignItems: "center", justifyContent: "center",
      flexShrink: 0,
    }}>
      <Icon size={24} color={`rgb(${color})`} />
    </div>
    <div>
      <p style={{ fontSize: "12px", opacity: 0.6, margin: 0 }}>{label}</p>
      <p style={{ fontSize: "26px", fontWeight: "800", margin: "2px 0 0", color: `rgb(${color})` }}>{value}</p>
      {sub && <p style={{ fontSize: "11px", opacity: 0.45, margin: 0 }}>{sub}</p>}
    </div>
  </div>
);

/* ─────────────────────────────────────────
   CONTAINER CARD
───────────────────────────────────────── */
const ContCard = ({ c, product, status, threshold, accent, accentRgb }) => {
  const statusColors = {
    normal: { color: "#22c55e", rgb: "34,197,94", label: "Normal" },
    low: { color: "#f97316", rgb: "249,115,22", label: "Low Stock" },
    out: { color: "#ef4444", rgb: "239,68,68", label: "Out of Stock" }
  };
  const s = statusColors[status];
  const pct = Math.min(100, Math.round((c.weight / 5) * 100));

  return (
    <div style={{
      background: "rgba(255,255,255,0.05)",
      backdropFilter: "blur(12px)",
      borderRadius: "16px",
      padding: "18px",
      border: `1px solid rgba(${s.rgb},0.2)`,
      boxShadow: `0 6px 24px rgba(${s.rgb},0.15)`,
      transition: "all 0.3s ease",
      cursor: "default",
    }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = "translateY(-6px) scale(1.02)";
        e.currentTarget.style.boxShadow = `0 20px 40px rgba(${s.rgb},0.35)`;
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = "translateY(0) scale(1)";
        e.currentTarget.style.boxShadow = `0 6px 24px rgba(${s.rgb},0.15)`;
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "10px" }}>
        <span style={{ fontSize: "11px", opacity: 0.5 }}>C-{100 + Number(c.id)}</span>
        <span style={{
          fontSize: "10px", fontWeight: "700", padding: "3px 9px",
          borderRadius: "20px", background: `rgba(${s.rgb},0.18)`,
          color: s.color, border: `1px solid rgba(${s.rgb},0.4)`
        }}>{s.label}</span>
      </div>

      <div style={{ fontSize: "26px", marginBottom: "6px" }}>{product?.icon || "📦"}</div>
      <h4 style={{ fontSize: "15px", fontWeight: "700", margin: "0 0 2px" }}>{product?.name || `Container ${c.id}`}</h4>
      <p style={{ fontSize: "11px", opacity: 0.55, margin: "0 0 14px" }}>{product?.type || "—"}</p>

      <p style={{ fontSize: "22px", fontWeight: "800", margin: "0 0 8px", color: s.color }}>{c.weight} kg</p>

      <div style={{ height: "6px", background: "rgba(255,255,255,0.12)", borderRadius: "6px", overflow: "hidden" }}>
        <div style={{
          height: "100%", width: `${pct}%`,
          background: `linear-gradient(90deg, rgb(${s.rgb}), rgba(${s.rgb},0.6))`,
          borderRadius: "6px", transition: "width 0.6s ease"
        }} />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "6px" }}>
        <span style={{ fontSize: "10px", opacity: 0.45 }}>Threshold: {threshold} kg</span>
        <span style={{ fontSize: "10px", opacity: 0.45 }}>{pct}%</span>
      </div>
      {c.updatedAt && (
        <p style={{ fontSize: "10px", opacity: 0.35, marginTop: "6px" }}>● Updated: {c.updatedAt}</p>
      )}
    </div>
  );
};

/* ─────────────────────────────────────────
   ADD CONTAINER MODAL
───────────────────────────────────────── */
const AddModal = ({ onClose, onAdd, accent }) => {
  const [cid, setCid] = useState("");
  const [weight, setWeight] = useState("");

  const handle = () => {
    if (!cid || !weight) return;
    onAdd({ id: parseInt(cid), weight: parseFloat(weight), updatedAt: new Date().toLocaleTimeString() });
    onClose();
  };

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)",
      backdropFilter: "blur(6px)", display: "flex", alignItems: "center",
      justifyContent: "center", zIndex: 999
    }}>
      <div style={{
        background: "#141928", border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: "20px", padding: "32px", width: "360px",
        boxShadow: "0 30px 80px rgba(0,0,0,0.6)"
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "24px" }}>
          <h3 style={{ margin: 0, fontSize: "18px" }}>Add Container</h3>
          <X size={20} style={{ cursor: "pointer", opacity: 0.6 }} onClick={onClose} />
        </div>
        <label style={{ fontSize: "12px", opacity: 0.6 }}>Container ID</label>
        <input value={cid} onChange={e => setCid(e.target.value)} placeholder="e.g. 6"
          style={inputStyle} />
        <label style={{ fontSize: "12px", opacity: 0.6, display: "block", marginTop: "12px" }}>Initial Weight (kg)</label>
        <input value={weight} onChange={e => setWeight(e.target.value)} placeholder="e.g. 3.5" type="number"
          style={inputStyle} />
        <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
          <button onClick={onClose} style={{ ...btnBase, flex: 1, background: "rgba(255,255,255,0.07)" }}>Cancel</button>
          <button onClick={handle} style={{ ...btnBase, flex: 1, background: `rgb(${accent === "#6366f1" ? "99,102,241" : accent.replace("#", "")})`, background: accent }}>Add</button>
        </div>
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────
   SETTINGS PANEL
───────────────────────────────────────── */
const SettingsPanel = ({ onClose, accent, domain }) => {
  const [notif, setNotif] = useState(true);
  const [autoOrder, setAutoOrder] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  const Toggle = ({ val, setVal }) => (
    <div onClick={() => setVal(!val)} style={{
      width: "44px", height: "24px", borderRadius: "12px",
      background: val ? accent : "rgba(255,255,255,0.15)",
      cursor: "pointer", position: "relative", transition: "background 0.3s"
    }}>
      <div style={{
        position: "absolute", top: "3px",
        left: val ? "23px" : "3px",
        width: "18px", height: "18px", borderRadius: "50%",
        background: "white", transition: "left 0.3s",
        boxShadow: "0 1px 4px rgba(0,0,0,0.3)"
      }} />
    </div>
  );

  const Section = ({ title }) => (
    <p style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "1px", opacity: 0.45, textTransform: "uppercase", margin: "20px 0 8px" }}>{title}</p>
  );

  const Row = ({ icon: Icon, label, right }) => (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "12px 14px", borderRadius: "12px",
      background: "rgba(255,255,255,0.04)", marginBottom: "6px",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <Icon size={16} opacity={0.7} />
        <span style={{ fontSize: "14px" }}>{label}</span>
      </div>
      {right}
    </div>
  );

  return (
    <div style={{
      position: "fixed", top: 0, right: 0, bottom: 0, width: "320px",
      background: "#0f1320", borderLeft: "1px solid rgba(255,255,255,0.08)",
      zIndex: 500, padding: "28px 20px", overflowY: "auto",
      boxShadow: "-20px 0 60px rgba(0,0,0,0.5)"
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
        <h3 style={{ margin: 0, fontSize: "18px" }}>Settings</h3>
        <X size={20} style={{ cursor: "pointer", opacity: 0.6 }} onClick={onClose} />
      </div>
      <p style={{ fontSize: "12px", opacity: 0.4, marginBottom: "20px" }}>{domain} Domain</p>

      {/* Domain image banner */}
      <div style={{
        borderRadius: "14px", overflow: "hidden", height: "100px", marginBottom: "4px",
        position: "relative"
      }}>
        <img src={DOMAIN_CONFIG[domain]?.img} alt={domain}
          style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to right, rgba(15,19,32,0.7), transparent)",
          display: "flex", alignItems: "center", padding: "16px"
        }}>
          <div>
            <p style={{ fontWeight: "800", fontSize: "14px", margin: 0 }}>{domain}</p>
            <p style={{ fontSize: "11px", opacity: 0.7, margin: 0 }}>{DOMAIN_CONFIG[domain]?.tagline}</p>
          </div>
        </div>
      </div>

      <Section title="Appearance" />
      <Row icon={darkMode ? Moon : Sun} label="Dark Mode" right={<Toggle val={darkMode} setVal={setDarkMode} />} />

      <Section title="Notifications" />
      <Row icon={Bell} label="Push Alerts" right={<Toggle val={notif} setVal={setNotif} />} />
      <Row icon={AlertTriangle} label="Low Stock Warnings" right={<Toggle val={true} setVal={() => {}} />} />

      <Section title="System" />
      <Row icon={ShoppingCart} label="Auto Reorder" right={<Toggle val={autoOrder} setVal={setAutoOrder} />} />
      <Row icon={User} label="Add Members" right={<ChevronRight size={16} opacity={0.4} />} />
      <Row icon={Shield} label="Manage Roles" right={<ChevronRight size={16} opacity={0.4} />} />
      <Row icon={Sliders} label="Preferences" right={<ChevronRight size={16} opacity={0.4} />} />

      <Section title="Account" />
      <Row icon={User} label="Profile Settings" right={<ChevronRight size={16} opacity={0.4} />} />
      <Row icon={Shield} label="Change Password" right={<ChevronRight size={16} opacity={0.4} />} />

      <Section title="About" />
      <Row icon={Info} label="About NeuroShelf" right={<ChevronRight size={16} opacity={0.4} />} />
      <Row icon={HelpCircle} label="Help & Support" right={<ChevronRight size={16} opacity={0.4} />} />
    </div>
  );
};

/* ─────────────────────────────────────────
   INPUT + BTN BASE STYLES
───────────────────────────────────────── */
const inputStyle = {
  width: "100%", padding: "10px 14px", borderRadius: "10px",
  background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)",
  color: "#fff", fontSize: "14px", outline: "none", marginTop: "6px",
  boxSizing: "border-box"
};
const btnBase = {
  padding: "10px 16px", borderRadius: "10px", border: "none",
  color: "#fff", cursor: "pointer", fontSize: "14px", fontWeight: "600"
};

/* ─────────────────────────────────────────
   MAIN DASHBOARD
───────────────────────────────────────── */
export default function Dashboard({ user, setUser }) {
  const [containers, setContainers] = useState([]);
  const [threshold] = useState(1.5);
  const [currentTime, setCurrentTime] = useState("");
  const [showSettings, setShowSettings] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [activeNav, setActiveNav] = useState("dashboard");
  const [alerts, setAlerts] = useState([]);
  const [showAlerts, setShowAlerts] = useState(false);

  const username = user?.name || "Admin";
  const domain = user?.domain || localStorage.getItem("domain") || "Smart Kitchen";
  const config = DOMAIN_CONFIG[domain] || DOMAIN_CONFIG["Smart Kitchen"];
  const PRODUCTS = config.products;
  const accent = config.accent;

  /* ── Fetch ── */
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("http://localhost:5000/containers");
        const data = await res.json();
        const latest = {};
        data.forEach(item => { latest[item.containerId] = item; });
        const formatted = Object.values(latest).map(item => ({
          id: item.containerId,
          weight: item.weight,
          updatedAt: new Date(item.timestamp).toLocaleTimeString()
        }));
        setContainers(formatted);
      } catch {
        // fallback demo data
        setContainers([
          { id: 1, weight: 2.4, updatedAt: new Date().toLocaleTimeString() },
          { id: 2, weight: 0.3, updatedAt: new Date().toLocaleTimeString() },
          { id: 3, weight: 3.1, updatedAt: new Date().toLocaleTimeString() },
          { id: 4, weight: 0.0, updatedAt: new Date().toLocaleTimeString() },
          { id: 5, weight: 1.8, updatedAt: new Date().toLocaleTimeString() },
        ]);
      }
      setCurrentTime(new Date().toLocaleString());
    };
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  /* ── Build alerts when containers change ── */
  useEffect(() => {
    const newAlerts = containers
      .filter(c => getStatus(c) !== "normal")
      .map(c => ({
        id: c.id,
        msg: `${PRODUCTS[c.id]?.name || `C-${c.id}`} is ${getStatus(c) === "out" ? "out of stock" : "low on stock"}`,
        type: getStatus(c)
      }));
    setAlerts(newAlerts);
  }, [containers]);

  const getStatus = (c) => {
    if (c.weight === 0) return "out";
    if (c.weight < threshold) return "low";
    return "normal";
  };

  const stats = {
    total: containers.length,
    normal: containers.filter(c => getStatus(c) === "normal").length,
    low: containers.filter(c => getStatus(c) === "low").length,
    out: containers.filter(c => getStatus(c) === "out").length
  };

  const lowStock = containers.filter(c => getStatus(c) === "low" || getStatus(c) === "out");

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("domain");
    setUser(null);
    window.location.href = "/";
  };

  const handleAddContainer = (newC) => {
    setContainers(prev => [...prev, newC]);
  };

  const handleRemoveContainer = (id) => {
    setContainers(prev => prev.filter(c => c.id !== id));
  };

  const navItems = [
    { id: "dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { id: "containers", icon: Package, label: "Containers" },
    { id: "cart", icon: ShoppingCart, label: "Cart", badge: lowStock.length },
    { id: "alerts", icon: Bell, label: "Alerts", badge: alerts.length },
    { id: "analytics", icon: BarChart2, label: "Analytics" },
    { id: "activity", icon: Activity, label: "Activity Log" },
  ];

  return (
    <div style={{
      display: "flex", height: "100vh", color: "#fff",
      fontFamily: "Inter, sans-serif",
      background: config.bg || "#0f172a",
      position: "relative", overflow: "hidden"
    }}>
      {/* BG grid */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "linear-gradient(rgba(255,255,255,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.025) 1px,transparent 1px)",
        backgroundSize: "50px 50px", zIndex: 0, pointerEvents: "none"
      }} />
      {/* BG glow */}
      <div style={{
        position: "absolute", width: "600px", height: "600px",
        background: `radial-gradient(circle, rgba(${config.accentRgb},0.12), transparent)`,
        top: "-150px", right: "-150px", zIndex: 0, pointerEvents: "none"
      }} />

      {/* ── LEFT SIDEBAR ── */}
      <aside style={{
        width: "220px", flexShrink: 0,
        background: "rgba(0,0,0,0.35)",
        backdropFilter: "blur(20px)",
        borderRight: "1px solid rgba(255,255,255,0.06)",
        display: "flex", flexDirection: "column",
        padding: "0", zIndex: 10, position: "relative"
      }}>
        {/* Logo */}
        <div style={{ padding: "22px 20px 16px" }}>
          <div style={{
            fontSize: "18px", fontWeight: "900",
            background: `linear-gradient(90deg, ${accent}, #22d3ee)`,
            WebkitBackgroundClip: "text", color: "transparent"
          }}>NEUROSHELF</div>
          <div style={{ fontSize: "11px", opacity: 0.45, marginTop: "2px" }}>{domain} System</div>
        </div>

        {/* Domain image strip */}
        <div style={{ margin: "0 12px 14px", borderRadius: "12px", overflow: "hidden", height: "80px", position: "relative" }}>
          <img src={config.img} alt={domain} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <div style={{
            position: "absolute", inset: 0,
            background: `linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)`
          }} />
          <p style={{ position: "absolute", bottom: "8px", left: "10px", margin: 0, fontSize: "10px", opacity: 0.75 }}>{config.tagline}</p>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "0 10px" }}>
          {navItems.map(item => (
            <div key={item.id}
              onClick={() => {
                setActiveNav(item.id);
                if (item.id === "alerts") setShowAlerts(!showAlerts);
              }}
              style={{
                display: "flex", alignItems: "center", gap: "10px",
                padding: "10px 12px", borderRadius: "10px", cursor: "pointer",
                marginBottom: "2px", fontSize: "14px", fontWeight: "500",
                background: activeNav === item.id ? `rgba(${config.accentRgb},0.18)` : "transparent",
                color: activeNav === item.id ? accent : "rgba(255,255,255,0.7)",
                borderLeft: activeNav === item.id ? `3px solid ${accent}` : "3px solid transparent",
                transition: "all 0.2s"
              }}>
              <item.icon size={16} />
              {item.label}
              {item.badge > 0 && (
                <span style={{
                  marginLeft: "auto", background: accent, color: "#fff",
                  fontSize: "10px", fontWeight: "700", padding: "1px 7px",
                  borderRadius: "10px"
                }}>{item.badge}</span>
              )}
            </div>
          ))}
        </nav>

        {/* Add / Remove */}
        <div style={{ padding: "10px 12px" }}>
          <button onClick={() => setShowAddModal(true)} style={{
            ...btnBase, width: "100%", marginBottom: "6px",
            background: `rgba(${config.accentRgb},0.18)`,
            border: `1px solid rgba(${config.accentRgb},0.35)`,
            color: accent, display: "flex", alignItems: "center", gap: "8px", justifyContent: "center"
          }}>
            <PlusCircle size={14} /> Add Container
          </button>
        </div>

        {/* Settings + Logout */}
        <div style={{ padding: "10px 12px 20px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <div onClick={() => setShowSettings(!showSettings)} style={{
            display: "flex", alignItems: "center", gap: "10px",
            padding: "10px 12px", borderRadius: "10px", cursor: "pointer",
            background: showSettings ? `rgba(${config.accentRgb},0.15)` : "transparent",
            color: showSettings ? accent : "rgba(255,255,255,0.65)",
            fontSize: "14px", transition: "all 0.2s"
          }}>
            <Settings size={16} /> Settings
          </div>
          <div onClick={logout} style={{
            display: "flex", alignItems: "center", gap: "10px",
            padding: "10px 12px", borderRadius: "10px", cursor: "pointer",
            color: "rgba(239,68,68,0.8)", fontSize: "14px", transition: "all 0.2s"
          }}
            onMouseEnter={e => e.currentTarget.style.background = "rgba(239,68,68,0.1)"}
            onMouseLeave={e => e.currentTarget.style.background = "transparent"}
          >
            <LogOut size={16} /> Logout
          </div>
        </div>
      </aside>

      {/* ── MAIN ── */}
      <main style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", position: "relative", zIndex: 1 }}>

        {/* Topbar */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "16px 24px",
          background: "rgba(0,0,0,0.2)",
          borderBottom: "1px solid rgba(255,255,255,0.05)",
          backdropFilter: "blur(10px)"
        }}>
          <div>
            <h1 style={{ margin: 0, fontSize: "20px", fontWeight: "700" }}>Welcome back, {username} 👋</h1>
            <p style={{ margin: 0, fontSize: "13px", opacity: 0.5 }}>Here's what's happening with your smart containers.</p>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            {/* Live */}
            <div style={{
              display: "flex", alignItems: "center", gap: "6px",
              background: "rgba(34,197,94,0.12)", padding: "6px 12px",
              borderRadius: "20px", fontSize: "12px", border: "1px solid rgba(34,197,94,0.25)"
            }}>
              <span style={{
                width: "7px", height: "7px", background: "#22c55e",
                borderRadius: "50%", boxShadow: "0 0 6px #22c55e",
                animation: "pulse 2s infinite"
              }} />
              Live
            </div>

            <span style={{ fontSize: "12px", opacity: 0.45 }}>{currentTime}</span>

            {/* Refresh */}
            <button onClick={() => setCurrentTime(new Date().toLocaleString())}
              style={{
                ...btnBase, padding: "7px 10px",
                background: "rgba(255,255,255,0.07)",
                display: "flex", alignItems: "center", gap: "6px", fontSize: "12px"
              }}>
              <RefreshCw size={13} /> Refresh
            </button>

            {/* Alerts bell */}
            <div style={{ position: "relative", cursor: "pointer" }}
              onClick={() => setShowAlerts(!showAlerts)}>
              <Bell size={20} opacity={0.7} />
              {alerts.length > 0 && (
                <span style={{
                  position: "absolute", top: "-6px", right: "-6px",
                  background: "#ef4444", fontSize: "9px", fontWeight: "700",
                  padding: "1px 5px", borderRadius: "10px", color: "#fff"
                }}>{alerts.length}</span>
              )}
            </div>

            {/* Settings */}
            <Settings size={20} opacity={0.7} style={{ cursor: "pointer" }}
              onClick={() => setShowSettings(!showSettings)} />
          </div>
        </div>

        {/* Scrollable content */}
        <div style={{ flex: 1, overflowY: "auto", padding: "20px 24px" }}>

          {/* Alert dropdown */}
          {showAlerts && alerts.length > 0 && (
            <div style={{
              background: "rgba(15,20,35,0.95)", border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "14px", padding: "16px", marginBottom: "16px",
              backdropFilter: "blur(12px)"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                <h4 style={{ margin: 0 }}>Active Alerts</h4>
                <X size={16} style={{ cursor: "pointer", opacity: 0.5 }} onClick={() => setShowAlerts(false)} />
              </div>
              {alerts.map(a => (
                <div key={a.id} style={{
                  display: "flex", alignItems: "center", gap: "10px",
                  padding: "8px 12px", borderRadius: "10px",
                  background: a.type === "out" ? "rgba(239,68,68,0.08)" : "rgba(249,115,22,0.08)",
                  marginBottom: "6px",
                  border: `1px solid ${a.type === "out" ? "rgba(239,68,68,0.2)" : "rgba(249,115,22,0.2)"}`
                }}>
                  {a.type === "out" ? <XCircle size={14} color="#ef4444" /> : <AlertTriangle size={14} color="#f97316" />}
                  <span style={{ fontSize: "13px" }}>{a.msg}</span>
                </div>
              ))}
            </div>
          )}

          {/* Stats row */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "14px", marginBottom: "20px" }}>
            <StatCard label="Total Containers" value={stats.total} icon={Package} color={config.accentRgb} sub="All locations" />
            <StatCard label="Normal" value={stats.normal} icon={CheckCircle} color="34,197,94" sub="Within range" />
            <StatCard label="Low Stock" value={stats.low} icon={AlertTriangle} color="249,115,22" sub="Below threshold" />
            <StatCard label="Out of Stock" value={stats.out} icon={XCircle} color="239,68,68" sub="Needs attention" />
          </div>

          {/* Main content: containers + cart */}
          <div style={{ display: "flex", gap: "20px" }}>

            {/* Containers grid */}
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "14px" }}>
                <h3 style={{ margin: 0, fontSize: "16px" }}>Container Status</h3>
                <button style={{
                  ...btnBase, fontSize: "12px", padding: "6px 14px",
                  background: "rgba(255,255,255,0.07)"
                }}>View All</button>
              </div>
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))",
                gap: "14px"
              }}>
                {containers.map(c => (
                  <div key={c.id} style={{ position: "relative" }}>
                    <ContCard
                      c={c}
                      product={PRODUCTS[c.id]}
                      status={getStatus(c)}
                      threshold={threshold}
                      accent={accent}
                      accentRgb={config.accentRgb}
                    />
                    <button
                      onClick={() => handleRemoveContainer(c.id)}
                      title="Remove"
                      style={{
                        position: "absolute", top: "10px", right: "10px",
                        background: "rgba(239,68,68,0.15)", border: "none",
                        borderRadius: "6px", padding: "3px 6px", cursor: "pointer",
                        color: "#ef4444", display: "flex", alignItems: "center"
                      }}>
                      <Minus size={11} />
                    </button>
                  </div>
                ))}
              </div>

              {/* IoT status bar */}
              <div style={{
                marginTop: "18px", padding: "14px 18px",
                background: "rgba(255,255,255,0.04)", borderRadius: "14px",
                border: "1px solid rgba(255,255,255,0.06)",
                display: "flex", alignItems: "center", justifyContent: "space-between"
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div style={{
                    width: "36px", height: "36px", borderRadius: "10px",
                    background: `rgba(${config.accentRgb},0.18)`,
                    display: "flex", alignItems: "center", justifyContent: "center"
                  }}>
                    <Activity size={16} color={accent} />
                  </div>
                  <div>
                    <p style={{ margin: 0, fontSize: "13px", fontWeight: "600" }}>Weights update in real-time via IoT sensors</p>
                    <p style={{ margin: 0, fontSize: "11px", opacity: 0.45 }}>Last synced a few seconds ago</p>
                  </div>
                </div>
                <div style={{
                  fontSize: "11px", padding: "4px 12px",
                  background: "rgba(34,197,94,0.12)", color: "#22c55e",
                  borderRadius: "20px", border: "1px solid rgba(34,197,94,0.25)"
                }}>● Connected</div>
              </div>
            </div>

            {/* Smart Cart */}
            <div style={{
              width: "270px", flexShrink: 0,
              background: "rgba(255,255,255,0.04)",
              backdropFilter: "blur(14px)",
              borderRadius: "18px",
              border: "1px solid rgba(255,255,255,0.07)",
              padding: "18px",
              display: "flex", flexDirection: "column"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
                <h3 style={{ margin: 0, fontSize: "15px" }}>Smart Cart</h3>
                <span style={{
                  background: accent, color: "#fff",
                  fontSize: "11px", fontWeight: "700", padding: "2px 9px", borderRadius: "10px"
                }}>{lowStock.length}</span>
              </div>

              <div style={{ flex: 1, overflowY: "auto" }}>
                {lowStock.length === 0 ? (
                  <div style={{ textAlign: "center", padding: "30px 0", opacity: 0.4 }}>
                    <CheckCircle size={28} style={{ margin: "0 auto 8px", display: "block" }} />
                    <p style={{ fontSize: "13px", margin: 0 }}>All containers are stable</p>
                  </div>
                ) : (
                  lowStock.map(item => (
                    <div key={item.id} style={{
                      display: "flex", justifyContent: "space-between", alignItems: "center",
                      padding: "10px 12px", borderRadius: "11px",
                      background: "rgba(255,255,255,0.04)",
                      marginBottom: "8px",
                      border: `1px solid rgba(${getStatus(item) === "out" ? "239,68,68" : "249,115,22"},0.15)`
                    }}>
                      <div>
                        <h4 style={{ margin: 0, fontSize: "13px", fontWeight: "600" }}>
                          {PRODUCTS[item.id]?.icon} {PRODUCTS[item.id]?.name || `Container ${item.id}`}
                        </h4>
                        <p style={{ margin: 0, fontSize: "11px", opacity: 0.5 }}>{item.weight} kg left</p>
                      </div>
                      <span style={{
                        fontSize: "10px", fontWeight: "700", padding: "3px 8px",
                        borderRadius: "8px",
                        background: getStatus(item) === "out" ? "rgba(239,68,68,0.15)" : "rgba(249,115,22,0.15)",
                        color: getStatus(item) === "out" ? "#ef4444" : "#f97316"
                      }}>
                        {getStatus(item) === "out" ? "OUT" : "LOW"}
                      </span>
                    </div>
                  ))
                )}
              </div>

              <button style={{
                ...btnBase, width: "100%", marginTop: "12px",
                background: `linear-gradient(135deg, ${accent}, rgba(${config.accentRgb},0.7))`,
                display: "flex", alignItems: "center", justifyContent: "center", gap: "8px"
              }}>
                <ShoppingCart size={14} /> Place Order
              </button>
            </div>

          </div>
        </div>
      </main>

      {/* ── SETTINGS PANEL ── */}
      {showSettings && (
        <SettingsPanel onClose={() => setShowSettings(false)} accent={accent} domain={domain} />
      )}

      {/* ── ADD MODAL ── */}
      {showAddModal && (
        <AddModal onClose={() => setShowAddModal(false)} onAdd={handleAddContainer} accent={accent} />
      )}

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 4px; }
      `}</style>
    </div>
  );
}