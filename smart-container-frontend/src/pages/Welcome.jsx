import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LogIn,
  UserPlus,
  BarChart3,
  BellRing,
  ShoppingCart,
  PackageCheck,
  Lock,
  Stethoscope,
  Utensils,
  Store,
  Truck,
  Info,
  ChevronRight
} from "lucide-react";

const IconBox = ({ children, color }) => (
  <div style={{ ...styles.iconContainer, background: color }}>
    {children}
  </div>
);

// Smart Shelf SVG Illustration
const SmartShelfIllustration = () => (
  <svg viewBox="0 0 420 380" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", maxWidth: "420px", filter: "drop-shadow(0 30px 60px rgba(124,58,237,0.3))" }}>
    <defs>
      <radialGradient id="glowGrad" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.15" />
        <stop offset="100%" stopColor="transparent" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="shelfGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#1e1b4b" />
        <stop offset="100%" stopColor="#0f0c29" />
      </linearGradient>
      <linearGradient id="screenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#0f172a" />
        <stop offset="100%" stopColor="#1e1b4b" />
      </linearGradient>
      <linearGradient id="barGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#7c3aed" />
        <stop offset="100%" stopColor="#22d3ee" />
      </linearGradient>
      <filter id="glow">
        <feGaussianBlur stdDeviation="3" result="blur" />
        <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>
    <ellipse cx="210" cy="200" rx="190" ry="170" fill="url(#glowGrad)" />
    <rect x="40" y="60" width="340" height="260" rx="20" fill="url(#shelfGrad)" stroke="rgba(124,58,237,0.4)" strokeWidth="1.5" />
    <rect x="55" y="140" width="310" height="6" rx="3" fill="rgba(255,255,255,0.06)" />
    <rect x="55" y="220" width="310" height="6" rx="3" fill="rgba(255,255,255,0.06)" />
    <rect x="72" y="80" width="70" height="55" rx="10" fill="rgba(34,197,94,0.12)" stroke="rgba(34,197,94,0.5)" strokeWidth="1.5" />
    <rect x="79" y="100" width="56" height="28" rx="6" fill="rgba(34,197,94,0.25)" />
    <text x="105" y="118" textAnchor="middle" fill="#22c55e" fontSize="9" fontWeight="700">2.4 kg</text>
    <circle cx="105" cy="88" r="5" fill="#22c55e" filter="url(#glow)" />
    <rect x="158" y="80" width="70" height="55" rx="10" fill="rgba(239,68,68,0.12)" stroke="rgba(239,68,68,0.5)" strokeWidth="1.5" />
    <rect x="165" y="115" width="56" height="13" rx="4" fill="rgba(239,68,68,0.3)" />
    <text x="193" y="108" textAnchor="middle" fill="#ef4444" fontSize="9" fontWeight="700">0.3 kg</text>
    <circle cx="193" cy="88" r="5" fill="#ef4444" filter="url(#glow)" />
    <text x="193" y="125" textAnchor="middle" fill="#ef4444" fontSize="7">⚠ LOW</text>
    <rect x="245" y="80" width="70" height="55" rx="10" fill="rgba(234,179,8,0.12)" stroke="rgba(234,179,8,0.4)" strokeWidth="1.5" />
    <rect x="252" y="104" width="56" height="24" rx="5" fill="rgba(234,179,8,0.2)" />
    <text x="280" y="118" textAnchor="middle" fill="#eab308" fontSize="9" fontWeight="700">1.1 kg</text>
    <circle cx="280" cy="88" r="5" fill="#eab308" filter="url(#glow)" />
    <rect x="72" y="152" width="165" height="60" rx="10" fill="url(#screenGrad)" stroke="rgba(124,58,237,0.4)" strokeWidth="1" />
    <text x="85" y="170" fill="rgba(255,255,255,0.5)" fontSize="7">NEUROSHELF MONITOR</text>
    <rect x="85" y="175" width="60" height="5" rx="2" fill="rgba(124,58,237,0.5)" />
    <rect x="85" y="183" width="40" height="5" rx="2" fill="rgba(34,211,238,0.4)" />
    <rect x="85" y="191" width="80" height="5" rx="2" fill="rgba(34,197,94,0.4)" />
    <rect x="165" y="190" width="8" height="15" rx="2" fill="#7c3aed" opacity="0.8" />
    <rect x="176" y="180" width="8" height="25" rx="2" fill="#22d3ee" opacity="0.8" />
    <rect x="187" y="185" width="8" height="20" rx="2" fill="#22c55e" opacity="0.8" />
    <rect x="198" y="175" width="8" height="30" rx="2" fill="#7c3aed" opacity="0.8" />
    <rect x="248" y="152" width="102" height="60" rx="10" fill="rgba(34,211,238,0.07)" stroke="rgba(34,211,238,0.35)" strokeWidth="1" />
    <text x="299" y="172" textAnchor="middle" fill="#22d3ee" fontSize="8" fontWeight="700">IoT SENSOR</text>
    <circle cx="299" cy="188" r="12" fill="none" stroke="#22d3ee" strokeWidth="1.5" strokeDasharray="4 2" opacity="0.7" />
    <circle cx="299" cy="188" r="6" fill="rgba(34,211,238,0.2)" stroke="#22d3ee" strokeWidth="1" />
    <circle cx="299" cy="188" r="2" fill="#22d3ee" filter="url(#glow)" />
    <text x="299" y="207" textAnchor="middle" fill="#22d3ee" fontSize="7" opacity="0.8">ACTIVE</text>
    <rect x="72" y="232" width="90" height="50" rx="10" fill="rgba(122,73,238,0.1)" stroke="rgba(122,73,238,0.4)" strokeWidth="1" />
    <text x="117" y="252" textAnchor="middle" fill="#a78bfa" fontSize="7" fontWeight="600">AUTO ORDER</text>
    <text x="117" y="266" textAnchor="middle" fill="#22c55e" fontSize="9" fontWeight="700">● ENABLED</text>
    <text x="117" y="277" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="7">3 items queued</text>
    <rect x="175" y="232" width="80" height="50" rx="10" fill="rgba(34,211,238,0.07)" stroke="rgba(34,211,238,0.3)" strokeWidth="1" />
    <text x="215" y="252" textAnchor="middle" fill="#22d3ee" fontSize="7" fontWeight="600">SMART LOCK</text>
    <text x="215" y="266" textAnchor="middle" fill="#22c55e" fontSize="9" fontWeight="700">🔒 SECURE</text>
    <rect x="268" y="232" width="82" height="50" rx="10" fill="rgba(239,68,68,0.07)" stroke="rgba(239,68,68,0.3)" strokeWidth="1" />
    <text x="309" y="252" textAnchor="middle" fill="#f87171" fontSize="7" fontWeight="600">ALERTS</text>
    <text x="309" y="266" textAnchor="middle" fill="#ef4444" fontSize="9" fontWeight="700">2 ACTIVE</text>
    <text x="309" y="277" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="7">Low stock x2</text>
    <path d="M105 80 Q155 30 299 152" fill="none" stroke="url(#barGrad)" strokeWidth="1" strokeDasharray="4 3" opacity="0.4" />
    <path d="M193 80 Q240 50 299 152" fill="none" stroke="rgba(34,211,238,0.3)" strokeWidth="1" strokeDasharray="4 3" opacity="0.4" />
    <path d="M280 80 Q290 110 299 152" fill="none" stroke="rgba(124,58,237,0.35)" strokeWidth="1" strokeDasharray="4 3" opacity="0.4" />
    <circle cx="185" cy="42" r="3" fill="#7c3aed" opacity="0.7" filter="url(#glow)" />
    <circle cx="248" cy="32" r="2" fill="#22d3ee" opacity="0.7" filter="url(#glow)" />
    <text x="210" y="340" textAnchor="middle" fill="rgba(255,255,255,0.25)" fontSize="10" fontFamily="monospace">NEUROSHELF v2.6 • LIVE</text>
    <rect x="80" y="328" width="100" height="1" rx="1" fill="url(#barGrad)" opacity="0.3" />
    <rect x="240" y="328" width="100" height="1" rx="1" fill="url(#barGrad)" opacity="0.3" />
  </svg>
);

const domains = [
  {
    id: "healthcare",
    icon: <Stethoscope size={22} color="#4361ee" />,
    iconBg: "rgba(67,97,238,0.18)",
    accent: "#4361ee",
    accentRgb: "67,97,238",
    label: "Healthcare",
    title: "Healthcare",
    desc: "Medicine tracking, expiry alerts & hospital inventory management.",
    img: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&q=80&auto=format&fit=crop",
  },
  {
    id: "kitchen",
    icon: <Utensils size={22} color="#16c784" />,
    iconBg: "rgba(22,199,132,0.18)",
    accent: "#16c784",
    accentRgb: "22,199,132",
    label: "Kitchen",
    title: "Smart Kitchen",
    desc: "Food stock tracking, smart alerts & kitchen inventory control.",
    img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80&auto=format&fit=crop",
  },
  {
    id: "retail",
    icon: <Store size={22} color="#f37a2a" />,
    iconBg: "rgba(243,122,42,0.18)",
    accent: "#f37a2a",
    accentRgb: "243,122,42",
    label: "Retail",
    title: "Retail",
    desc: "Product stock analytics, sales tracking & inventory optimization.",
    img: "https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?w=600&q=80&auto=format&fit=crop",
  },
  {
    id: "logistics",
    icon: <Truck size={22} color="#7a49ee" />,
    iconBg: "rgba(122,73,238,0.18)",
    accent: "#7a49ee",
    accentRgb: "122,73,238",
    label: "Logistics",
    title: "Logistics",
    desc: "Warehouse monitoring, supply chain tracking & automated shipping.",
    img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&q=80&auto=format&fit=crop",
  },
];

const DomainCard = ({ domain }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      style={{
        ...styles.domainCard,
        boxShadow: hovered
          ? `0 20px 50px rgba(${domain.accentRgb},0.22), 0 4px 20px rgba(0,0,0,0.5)`
          : "0 4px 20px rgba(0,0,0,0.3)",
        transform: hovered ? "translateY(-7px)" : "translateY(0)",
        border: hovered
          ? `1px solid rgba(${domain.accentRgb},0.35)`
          : "1px solid rgba(255,255,255,0.07)",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div style={styles.domainImgWrapper}>
        <img
          src={domain.img}
          alt={domain.title}
          style={{
            ...styles.domainImg,
            transform: hovered ? "scale(1.07)" : "scale(1)",
          }}
        />
        <div style={{
          ...styles.domainImgOverlay,
          background: `linear-gradient(to bottom, rgba(${domain.accentRgb},0.06) 0%, rgba(8,11,26,0.88) 100%)`,
        }} />
        {/* Floating badge */}
        <div style={{
          ...styles.domainImgBadge,
          background: `rgba(${domain.accentRgb},0.2)`,
          border: `1px solid rgba(${domain.accentRgb},0.5)`,
          color: domain.accent,
        }}>
          {domain.label}
        </div>
      </div>

      {/* Body */}
      <div style={styles.domainBody}>
        <div style={styles.domainIconRow}>
          <div style={{ ...styles.domainIconBox, background: domain.iconBg }}>
            {domain.icon}
          </div>
          <h3 style={styles.domainTitle}>{domain.title}</h3>
        </div>
        <p style={styles.domainDesc}>{domain.desc}</p>
        <div style={{ ...styles.domainLink, color: domain.accent }}>
          Select Domain <ChevronRight size={14} style={{ display: "inline", verticalAlign: "middle" }} />
        </div>
      </div>

      {/* Bottom accent line */}
      <div style={{
        ...styles.domainAccentBar,
        background: `linear-gradient(90deg, ${domain.accent}, transparent)`,
        opacity: hovered ? 1 : 0.35,
        transition: "opacity 0.3s",
      }} />
    </div>
  );
};

export default function Welcome() {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = ["home", "features", "domains", "about"];
    const observers = sections.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const observer = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { threshold: 0.4 }
      );
      observer.observe(el);
      return observer;
    });
    return () => observers.forEach((o) => o && o.disconnect());
  }, []);

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  const navItemStyle = (id) => ({
    ...styles.navItem,
    color: activeSection === id ? "#22d3ee" : "#fff",
    borderBottom: activeSection === id ? "2px solid #22d3ee" : "2px solid transparent",
    paddingBottom: "2px",
    transition: "color 0.3s, border-color 0.3s",
  });

  return (
    <div style={styles.wrapper}>
      <div style={styles.grid}></div>
      <div style={styles.glow1}></div>
      <div style={styles.glow2}></div>

      {/* NAVBAR */}
      <div style={styles.navbar}>
        <div style={styles.logo}>NEUROSHELF</div>
        <div style={styles.navLinks}>
          <span onClick={() => scrollTo("home")} style={navItemStyle("home")}>Home</span>
          <span onClick={() => scrollTo("features")} style={navItemStyle("features")}>Features</span>
          <span onClick={() => scrollTo("domains")} style={navItemStyle("domains")}>Domains</span>
          <span onClick={() => scrollTo("about")} style={navItemStyle("about")}>About</span>
          <button onClick={() => navigate("/login")} style={styles.loginBtn}>
            <LogIn size={16} /> Login
          </button>
          <button onClick={() => navigate("/signup")} style={styles.registerBtn}>
            <UserPlus size={16} /> Register
          </button>
        </div>
      </div>

      {/* HERO */}
      <section id="home" style={styles.hero}>
        <div style={styles.left}>
          <h1 style={styles.title}>NEUROSHELF</h1>
          <h2 style={styles.subtitle}>The Future of Smart Storage</h2>
          <p style={styles.desc}>
            Track container weight, detect low stock instantly, and automate
            ordering — powered by IoT intelligence.
          </p>
          <button style={styles.startBtn} onClick={() => scrollTo("features")}>Start Smart Tracking →</button>
        </div>
        <div style={styles.illustrationWrapper}>
          <SmartShelfIllustration />
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" style={styles.section}>
        <div style={styles.sectionHeaderRow}>
          <h2 style={styles.sectionTitleNoMargin}>System Features</h2>
          <p style={styles.sectionSubtitle}>Advanced IoT capabilities for modern storage.</p>
        </div>
        <div style={styles.featuresLayout}>
          <div style={styles.featureRow}>
            <div style={{ ...styles.featureCard, ...styles.featureGreen }}>
              <div style={styles.featureNumBadge}>01</div>
              <IconBox color="rgba(255,255,255,0.15)"><PackageCheck size={26} color="#fff" /></IconBox>
              <h3 style={styles.featureCardTitle}>Smart Inventory</h3>
              <p style={styles.featureCardDesc}>High-precision weight sensors automatically track every gram of your stock.</p>
              <div style={styles.selectLink}>Learn More <ChevronRight size={14}/></div>
            </div>
            <div style={{ ...styles.featureCard, ...styles.featureBlue }}>
              <div style={styles.featureNumBadge}>02</div>
              <IconBox color="rgba(255,255,255,0.15)"><BarChart3 size={26} color="#fff" /></IconBox>
              <h3 style={styles.featureCardTitle}>Live Dashboard</h3>
              <p style={styles.featureCardDesc}>Comprehensive visualization of usage history and status at a glance.</p>
              <div style={styles.selectLink}>View Demo <ChevronRight size={14}/></div>
            </div>
            <div style={{ ...styles.featureCard, ...styles.featureOrange }}>
              <div style={styles.featureNumBadge}>03</div>
              <IconBox color="rgba(255,255,255,0.15)"><BellRing size={26} color="#fff" /></IconBox>
              <h3 style={styles.featureCardTitle}>Smart Alerts</h3>
              <p style={styles.featureCardDesc}>Instant notifications before you run out of essential items.</p>
              <div style={styles.selectLink}>Configure <ChevronRight size={14}/></div>
            </div>
          </div>
          <div style={{ ...styles.featureRow, marginTop: "25px" }}>
            <div style={{ ...styles.featureCard, ...styles.featurePurple }}>
              <div style={styles.featureNumBadge}>04</div>
              <IconBox color="rgba(255,255,255,0.15)"><ShoppingCart size={26} color="#fff" /></IconBox>
              <h3 style={styles.featureCardTitle}>Auto Reorder System</h3>
              <p style={styles.featureCardDesc}>Automatically suggests refills or simulates 'Add to Cart' when stock hits low thresholds.</p>
              <div style={styles.selectLink}>Activate <ChevronRight size={14}/></div>
            </div>
            <div style={{ ...styles.featureCard, ...styles.featureTeal }}>
              <div style={styles.featureNumBadge}>05</div>
              <IconBox color="rgba(48, 17, 17, 0.15)"><BarChart3 size={26} color="#fff" /></IconBox>
              <h3 style={styles.featureCardTitle}>Usage Tracking</h3>
              <p style={styles.featureCardDesc}>Predictive analytics to tell you exactly when your supplies will finish.</p>
              <div style={styles.selectLink}>Analyze <ChevronRight size={14}/></div>
            </div>
            <div style={{ ...styles.featureCard, ...styles.featureDark }}>
              <div style={styles.featureNumBadge}>06</div>
              <IconBox color="rgba(255,255,255,0.15)"><Lock size={26} color="#fff" /></IconBox>
              <h3 style={styles.featureCardTitle}>Smart Lock</h3>
              <p style={styles.featureCardDesc}>Optional app-controlled locking for sensitive or restricted items.</p>
              <div style={styles.selectLink}>Setup <ChevronRight size={14}/></div>
            </div>
          </div>
        </div>
      </section>

      {/* DOMAINS */}
      <section id="domains" style={styles.section}>
        <div style={styles.sectionHeaderRow}>
          <h2 style={styles.sectionTitleNoMargin}></h2>
          <p style={styles.sectionSubtitle}>Tailored solutions for every industry.</p>
        </div>
        <div style={styles.domainGrid}>
          {domains.map((d) => <DomainCard key={d.id} domain={d} />)}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={styles.aboutSection}>
        <div style={styles.aboutContent}>
          <div style={styles.aboutHeader}>
            <Info size={40} color="#8bbdff" />
            <h2 style={{ fontSize: "42px", margin: "10px 0" }}>About NeuroShelf</h2>
          </div>
          <div style={styles.aboutGlass}>
            <p style={styles.aboutTextMain}>
              NEUROSHELF is the bridge between physical inventory and digital intelligence.
              Our mission is to eliminate wastage and stockouts through precision IoT engineering.
            </p>
            <div style={styles.aboutStats}>
              <div style={styles.statItem}><h3>99%</h3><p>Accuracy</p></div>
              <div style={styles.statItem}><h3>24/7</h3><p>Monitoring</p></div>
              <div style={styles.statItem}><h3>0%</h3><p>Human Error</p></div>
            </div>
          </div>
        </div>
      </section>

      <footer style={styles.footer}>
        <p>© 2026 NEUROSHELF - Intelligence in Every Gram</p>
      </footer>
    </div>
  );
}

/* ================= STYLES ================= */

const styles = {
  wrapper: {
    minHeight: "100vh",
    background: "#080b1a",
    color: "#fff",
    fontFamily: "'Inter', sans-serif",
    position: "relative",
    overflowX: "hidden",
  },
  grid: {
    position: "absolute", width: "100%", height: "100%",
    backgroundImage: "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
    backgroundSize: "50px 50px", zIndex: 0,
  },
  glow1: {
    position: "absolute", width: "600px", height: "600px",
    background: "radial-gradient(circle, rgba(124,58,237,0.1), transparent)",
    top: "-100px", left: "-100px", zIndex: 0,
  },
  glow2: {
    position: "absolute", width: "600px", height: "600px",
    background: "radial-gradient(circle, rgba(34,211,238,0.08), transparent)",
    bottom: "0", right: "0", zIndex: 0,
  },
  navbar: {
    position: "sticky", top: 0,
    display: "flex", justifyContent: "space-between",
    padding: "15px 80px",
    background: "rgba(8,11,26,0.9)",
    backdropFilter: "blur(15px)",
    zIndex: 100,
    borderBottom: "1px solid rgba(255,255,255,0.05)",
  },
  logo: {
    fontSize: "26px", fontWeight: "900",
    background: "linear-gradient(90deg, #7c3aed, #22d3ee)",
    WebkitBackgroundClip: "text", color: "transparent", letterSpacing: "1px",
  },
  navLinks: { display: "flex", gap: "30px", alignItems: "center" },
  navItem: { cursor: "pointer", fontSize: "15px", fontWeight: "500" },
  loginBtn: {
    background: "transparent", border: "1px solid rgba(255,255,255,0.2)", color: "#fff",
    padding: "10px 20px", borderRadius: "10px", cursor: "pointer", display: "flex", gap: "8px", alignItems: "center",
  },
  registerBtn: {
    background: "linear-gradient(45deg, #6a5cff, #9f7bff)", border: "none", color: "#fff",
    padding: "10px 20px", borderRadius: "10px", cursor: "pointer", display: "flex", gap: "8px", alignItems: "center",
  },
  hero: {
    display: "flex", justifyContent: "space-between", alignItems: "center",
    padding: "120px 80px", position: "relative", zIndex: 1, gap: "40px",
  },
  left: { maxWidth: "650px" },
  title: { fontSize: "80px", fontWeight: "900", margin: 0, lineHeight: 1, letterSpacing: "-2px" },
  subtitle: { fontSize: "32px", margin: "20px 0", color: "#8bbdff", fontWeight: "300" },
  desc: { color: "#aab", marginBottom: "40px", fontSize: "19px", lineHeight: "1.7", maxWidth: "500px" },
  startBtn: {
    background: "linear-gradient(90deg, #7c3aed, #22d3ee)",
    padding: "16px 32px", borderRadius: "12px", border: "none",
    color: "#fff", cursor: "pointer", fontSize: "18px", fontWeight: "600",
  },
  illustrationWrapper: {
    flexShrink: 0, width: "420px",
    display: "flex", alignItems: "center", justifyContent: "center",
  },

  section: { padding: "100px 80px", position: "relative", zIndex: 1 },
  sectionHeaderRow: {
    display: "flex", justifyContent: "space-between", alignItems: "flex-end",
    marginBottom: "60px", borderBottom: "1px solid rgba(255,255,255,0.05)", paddingBottom: "25px",
  },
  sectionTitleNoMargin: { fontSize: "52px", fontWeight: "800", margin: 0 },
  sectionSubtitle: { color: "#8bbdff", margin: 0, fontSize: "18px", opacity: 0.8 },

  featuresLayout: { maxWidth: "1400px", margin: "0 auto" },
  featureRow: { display: "flex", gap: "25px" },
  featureCard: {
    flex: 1, padding: "35px", borderRadius: "24px", textAlign: "left",
    transition: "transform 0.25s, box-shadow 0.25s",
    position: "relative", overflow: "hidden",
    border: "1px solid rgba(255,255,255,0.1)",
    boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
  },
  featureBlue: { background: "linear-gradient(135deg, #3a56e0 0%, #4361ee 100%)" },
  featureGreen: { background: "linear-gradient(135deg, #12b06f 0%, #16c784 100%)" },
  featureOrange: { background: "linear-gradient(135deg, #d96720 0%, #f37a2a 100%)" },
  featurePurple: { background: "linear-gradient(135deg, #6535d8 0%, #7a49ee 100%)" },
  featureTeal: { background: "linear-gradient(135deg, #0882c8 0%, #0ea5e9 100%)" },
  featureDark: { background: "linear-gradient(135deg, #12113a 0%, #1e1e3f 100%)" },
  featureNumBadge: {
    position: "absolute", top: "18px", right: "20px",
    fontSize: "44px", fontWeight: "900", color: "rgba(255,255,255,0.08)",
    lineHeight: 1, userSelect: "none",
  },
  featureCardTitle: { fontSize: "22px", fontWeight: "800", margin: "0 0 12px 0" },
  featureCardDesc: { fontSize: "15px", color: "rgba(255,255,255,0.88)", lineHeight: "1.6", marginBottom: "25px", minHeight: "72px" },
  iconContainer: { width: "55px", height: "55px", borderRadius: "14px", display: "flex", justifyContent: "center", alignItems: "center", marginBottom: "25px" },
  selectLink: { fontSize: "15px", fontWeight: "700", cursor: "pointer", display: "flex", alignItems: "center", gap: "5px" },

  // Domain Cards — image-based
  domainGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "28px",
  },
  domainCard: {
    borderRadius: "24px",
    overflow: "hidden",
    background: "#0d1022",
    cursor: "pointer",
    transition: "transform 0.3s, box-shadow 0.3s, border 0.3s",
    position: "relative",
    display: "flex",
    flexDirection: "column",
  },
  domainImgWrapper: {
    position: "relative",
    height: "165px",
    overflow: "hidden",
  },
  domainImg: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    transition: "transform 0.5s ease",
    display: "block",
  },
  domainImgOverlay: {
    position: "absolute",
    inset: 0,
  },
  domainImgBadge: {
    position: "absolute",
    top: "14px",
    right: "14px",
    fontSize: "11px",
    fontWeight: "700",
    padding: "4px 12px",
    borderRadius: "20px",
    letterSpacing: "0.5px",
    textTransform: "uppercase",
    backdropFilter: "blur(8px)",
  },
  domainBody: {
    padding: "22px 26px 26px",
    flex: 1,
    display: "flex",
    flexDirection: "column",
  },
  domainIconRow: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    marginBottom: "12px",
  },
  domainIconBox: {
    width: "40px", height: "40px",
    borderRadius: "11px",
    display: "flex", alignItems: "center", justifyContent: "center",
    flexShrink: 0,
  },
  domainTitle: { fontSize: "22px", fontWeight: "800", margin: 0 },
  domainDesc: { fontSize: "14px", color: "#8a90aa", lineHeight: "1.65", marginBottom: "18px", flex: 1 },
  domainLink: { fontSize: "14px", fontWeight: "700", display: "flex", alignItems: "center", gap: "4px" },
  domainAccentBar: {
    position: "absolute",
    bottom: 0, left: 0, right: 0,
    height: "3px",
  },

  aboutSection: { padding: "120px 80px", background: "rgba(255,255,255,0.01)" },
  aboutContent: { maxWidth: "1000px", margin: "0 auto", textAlign: "center" },
  aboutHeader: { marginBottom: "40px" },
  aboutGlass: {
    background: "rgba(255,255,255,0.03)", padding: "50px", borderRadius: "30px",
    border: "1px solid rgba(255,255,255,0.1)", backdropFilter: "blur(10px)",
  },
  aboutTextMain: { fontSize: "22px", lineHeight: "1.8", color: "#ccd", marginBottom: "40px" },
  aboutStats: { display: "flex", justifyContent: "space-around", borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "40px" },
  statItem: {},
  footer: { padding: "40px", textAlign: "center", borderTop: "1px solid rgba(255,255,255,0.05)", color: "#666", fontSize: "14px" },
};