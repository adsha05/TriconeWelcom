import { useState, useEffect, useId, useRef } from "react";

/* ─── DESIGN TOKENS ──────────────────────────────────────────────────────────── */
// Teal gradient: #2DCFB3 → #0AB5D4 (matches logo)
// Light theme: white/near-white backgrounds, near-black text

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&family=Noto+Sans+Devanagari:wght@700;800;900&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --teal:        #2DCFB3;
    --teal-dark:   #0AB5D4;
    --teal-grad:   linear-gradient(135deg, #2DCFB3 0%, #0AB5D4 100%);
    --teal-subtle: rgba(45, 207, 179, 0.07);
    --teal-border: rgba(45, 207, 179, 0.25);

    --ink:    #0D0D0D;
    --ink2:   #1A1A1A;
    --ink3:   #3D3D3D;
    --ink4:   #6B6B6B;
    --ink5:   #9B9B9B;

    --bg:      #FFFFFF;
    --bg2:     #F7F8FA;
    --bg3:     #F0F2F5;
    --border:  #E8EAED;
    --border2: #D1D5DB;

    --green:  #16A34A;
    --red:    #DC2626;
    --amber:  #D97706;
    --purple: #7C3AED;

    --radius-sm: 8px;
    --radius:    12px;
    --radius-lg: 18px;
    --radius-xl: 24px;

    --shadow-sm: 0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04);
    --shadow:    0 4px 16px rgba(0,0,0,0.06), 0 2px 6px rgba(0,0,0,0.04);
    --shadow-lg: 0 12px 40px rgba(0,0,0,0.08), 0 4px 12px rgba(0,0,0,0.04);
    --shadow-teal: 0 8px 32px rgba(45,207,179,0.18);
  }

  html { scroll-behavior: smooth; }

  body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    background: var(--bg);
    color: var(--ink);
    -webkit-font-smoothing: antialiased;
    line-height: 1.6;
  }

  /* Typography */
  .h1 {
    font-size: clamp(44px, 6vw, 80px);
    font-weight: 900;
    letter-spacing: -0.04em;
    line-height: 1.0;
    color: var(--ink);
  }
  .h1 .accent {
    background: var(--teal-grad);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .h2 {
    font-size: clamp(30px, 4vw, 48px);
    font-weight: 800;
    letter-spacing: -0.035em;
    line-height: 1.1;
    color: var(--ink);
  }
  .h3 {
    font-size: 20px;
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1.3;
    color: var(--ink);
  }
  .body-xl {
    font-size: 18px;
    color: var(--ink4);
    line-height: 1.7;
    font-weight: 400;
  }
  .body-lg {
    font-size: 16px;
    color: var(--ink4);
    line-height: 1.7;
  }
  .body {
    font-size: 14px;
    color: var(--ink4);
    line-height: 1.65;
  }
  .label {
    display: inline-block;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--teal-dark);
    margin-bottom: 14px;
    font-family: 'JetBrains Mono', monospace;
  }
  .mono {
    font-family: 'JetBrains Mono', monospace;
    font-size: 12px;
    color: var(--ink5);
  }

  /* Layout */
  .container {
    max-width: 1120px;
    margin: 0 auto;
    padding: 0 32px;
  }
  .section {
    padding: 100px 0;
  }
  .section-sm {
    padding: 72px 0;
  }

  /* Buttons */
  .btn-primary {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 13px 24px;
    background: var(--teal-grad);
    color: white;
    font-size: 15px;
    font-weight: 700;
    border-radius: var(--radius);
    border: none;
    cursor: pointer;
    text-decoration: none;
    transition: opacity 0.15s, transform 0.15s, box-shadow 0.15s;
    box-shadow: var(--shadow-teal);
    letter-spacing: -0.01em;
  }
  .btn-primary:hover {
    opacity: 0.92;
    transform: translateY(-1px);
    box-shadow: 0 12px 40px rgba(45,207,179,0.28);
  }
  .btn-secondary {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 13px 24px;
    background: white;
    color: var(--ink2);
    font-size: 15px;
    font-weight: 600;
    border-radius: var(--radius);
    border: 1.5px solid var(--border2);
    cursor: pointer;
    text-decoration: none;
    transition: border-color 0.15s, transform 0.15s, box-shadow 0.15s;
    letter-spacing: -0.01em;
  }
  .btn-secondary:hover {
    border-color: var(--teal-border);
    transform: translateY(-1px);
    box-shadow: var(--shadow-sm);
  }

  /* Card */
  .card {
    background: white;
    border: 1.5px solid var(--border);
    border-radius: var(--radius-lg);
    padding: 28px;
    transition: border-color 0.2s, box-shadow 0.2s, transform 0.2s;
  }
  .card:hover {
    border-color: var(--teal-border);
    box-shadow: var(--shadow);
    transform: translateY(-2px);
  }

  /* Tag/badge */
  .tag {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 5px 12px;
    background: var(--teal-subtle);
    border: 1px solid var(--teal-border);
    border-radius: 20px;
    font-size: 12px;
    font-weight: 600;
    color: var(--teal-dark);
  }

  /* Score bar */
  .score-bar-track {
    height: 4px;
    background: var(--bg3);
    border-radius: 2px;
    overflow: hidden;
  }
  .score-bar-fill {
    height: 100%;
    background: var(--teal-grad);
    border-radius: 2px;
    transition: width 0.8s ease;
  }

  /* Step number */
  .step-num {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    background: var(--bg3);
    border: 1.5px solid var(--border);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 11px;
    font-weight: 800;
    color: var(--ink5);
    flex-shrink: 0;
    font-family: 'JetBrains Mono', monospace;
    transition: background 0.2s, border-color 0.2s, color 0.2s;
  }
  .step-num.active {
    background: var(--teal-grad);
    border-color: transparent;
    color: white;
  }

  /* Dot */
  .teal-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--teal);
    flex-shrink: 0;
  }

  /* Animations */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
  @keyframes slideRight {
    from { transform: translateX(-100%); }
    to   { transform: translateX(0); }
  }
  @keyframes progressBar {
    from { width: 0%; }
    to   { width: 100%; }
  }
  @keyframes blink {
    0%, 100% { opacity: 1; }
    50%       { opacity: 0; }
  }
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
  @keyframes pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50%       { opacity: 0.7; transform: scale(1.15); }
  }
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    20%, 60% { transform: translateX(-4px); }
    40%, 80% { transform: translateX(4px); }
  }
  @keyframes marquee {
    from { transform: translateX(0); }
    to   { transform: translateX(-50%); }
  }
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50%       { transform: translateY(-6px); }
  }

  /* Responsive */
  @media (max-width: 900px) {
    .two-col-hero { grid-template-columns: 1fr !important; }
    .two-col      { grid-template-columns: 1fr !important; }
    .three-col    { grid-template-columns: 1fr !important; }
    .sticky-left  { position: static !important; }
    .hide-mobile  { display: none !important; }
    .show-mobile  { display: inline-flex !important; }
  }
  @media (max-width: 640px) {
    .container { padding: 0 20px; }
    .section   { padding: 72px 0; }
    .h1 { font-size: 38px; }
    .h2 { font-size: 28px; }
  }
`;

/* ─── ICONS ──────────────────────────────────────────────────────────────────── */
const Icon = {
  ArrowRight: () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Check: () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M2.5 7l3.5 3.5 5.5-6" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  ChevronDown: () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  BarChart: () => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <rect x="2" y="10" width="3" height="6" rx="1" fill="currentColor" opacity="0.5"/>
      <rect x="7.5" y="6" width="3" height="10" rx="1" fill="currentColor" opacity="0.75"/>
      <rect x="13" y="2" width="3" height="14" rx="1" fill="currentColor"/>
    </svg>
  ),
  Signal: () => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path d="M2 14c1.5-4 3.5-6 7-6s5.5 2 7 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" opacity="0.4"/>
      <path d="M5 14c1-2.5 2-3.5 4-3.5s3 1 4 3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" opacity="0.7"/>
      <circle cx="9" cy="14" r="1.5" fill="currentColor"/>
    </svg>
  ),
  Users: () => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <circle cx="7" cy="6" r="2.5" stroke="currentColor" strokeWidth="1.6"/>
      <path d="M2 15c0-2.8 2.2-5 5-5s5 2.2 5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
      <circle cx="13" cy="6" r="2" stroke="currentColor" strokeWidth="1.4" opacity="0.6"/>
      <path d="M15.5 15c0-2-1.3-3.7-3-4.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity="0.6"/>
    </svg>
  ),
  Zap: () => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path d="M10 2L4 10h5l-1 6 7-9h-5l1-5z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
    </svg>
  ),
  Target: () => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="1.6"/>
      <circle cx="9" cy="9" r="4" stroke="currentColor" strokeWidth="1.4" opacity="0.6"/>
      <circle cx="9" cy="9" r="1.5" fill="currentColor"/>
    </svg>
  ),
  Layers: () => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path d="M9 2L2 6l7 4 7-4-7-4z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
      <path d="M2 10l7 4 7-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" opacity="0.6"/>
      <path d="M2 14l7 4 7-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" opacity="0.35"/>
    </svg>
  ),
  Refresh: () => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path d="M14.5 9a5.5 5.5 0 11-1.5-3.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
      <path d="M13 2v4h-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Menu: () => (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <path d="M3 6h16M3 11h16M3 16h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  ),
  X: () => (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <path d="M5 5l12 12M17 5L5 17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  ),
};

/* ─── LOGO ───────────────────────────────────────────────────────────────────── */
function TriconeLogo({ height = 36 }) {
  const gradientId = useId();
  const width = height * (860 / 160);

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 860 160"
      role="img"
      aria-label="Tricone SaaS logo with perfectly centered त्र"
      width={width}
      height={height}
      style={{ display: "block", flexShrink: 0, maxWidth: "100%" }}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="140" y2="140" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4EC42D" />
          <stop offset="100%" stopColor="#2DC4A6" />
        </linearGradient>
      </defs>

      <rect x="40" y="20" width="120" height="120" rx="32" fill={`url(#${gradientId})`} />

      <text
        x="100"
        y="110"
        textAnchor="middle"
        fontSize="104"
        fontWeight="900"
        fill="#FFFFFF"
        style={{
          fontFamily:
            "'Noto Sans Devanagari','Hind','Mukta','Mangal','Devanagari Sangam MN',sans-serif",
        }}
      >
        त्र
      </text>

      <text
        x="180"
        y="110"
        textAnchor="start"
        fontFamily="ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
        fontWeight="800"
        fontSize="92"
        fill="#0F172A"
        letterSpacing="-2.5"
      >
        Tricone
      </text>
    </svg>
  );
}

/* ─── HOOK: SCROLL REVEAL ────────────────────────────────────────────────────── */
function useScrollReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

/* ─── NAV ────────────────────────────────────────────────────────────────────── */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "How it works", href: "#how-it-works" },
    { label: "Features", href: "#features" },
    { label: "Who it's for", href: "#who" },
  ];

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      padding: "0 32px",
      height: 64,
      display: "flex", alignItems: "center",
      background: scrolled ? "rgba(255,255,255,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
      transition: "background 0.25s, border-color 0.25s, backdrop-filter 0.25s",
    }}>
      <div style={{ maxWidth: 1120, margin: "0 auto", width: "100%", display: "flex", alignItems: "center", gap: 0 }}>
        {/* Logo */}
        <a href="#" style={{ display: "flex", alignItems: "center", textDecoration: "none", marginRight: "auto" }}>
          <TriconeLogo height={30} />
        </a>

        {/* Desktop links */}
        <div className="hide-mobile" style={{ display: "flex", alignItems: "center", gap: 32, marginRight: 32 }}>
          {links.map(l => (
            <a key={l.label} href={l.href} style={{ fontSize: 14, fontWeight: 500, color: "var(--ink4)", textDecoration: "none", transition: "color 0.15s" }}
              onMouseEnter={e => e.target.style.color = "var(--ink)"}
              onMouseLeave={e => e.target.style.color = "var(--ink4)"}
            >{l.label}</a>
          ))}
        </div>

        {/* CTAs */}
        <div className="hide-mobile" style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button style={{ fontSize: 14, fontWeight: 600, color: "var(--ink4)", background: "none", border: "none", cursor: "pointer", padding: "8px 12px" }}>
            Sign in
          </button>
          <a href="#demo" className="btn-primary" style={{ fontSize: 14, padding: "9px 18px" }}>
            Try the Demo
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ display: "none", background: "none", border: "none", cursor: "pointer", color: "var(--ink)", padding: 4 }}
          className="show-mobile"
        >
          {menuOpen ? <Icon.X /> : <Icon.Menu />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          position: "absolute", top: 64, left: 0, right: 0,
          background: "white", borderBottom: "1px solid var(--border)",
          padding: "16px 24px 24px",
          display: "flex", flexDirection: "column", gap: 4,
        }}>
          {links.map(l => (
            <a key={l.label} href={l.href} onClick={() => setMenuOpen(false)}
              style={{ fontSize: 16, fontWeight: 500, color: "var(--ink3)", textDecoration: "none", padding: "10px 0", borderBottom: "1px solid var(--border)" }}>
              {l.label}
            </a>
          ))}
          <a href="#demo" className="btn-primary" style={{ marginTop: 12, justifyContent: "center" }}>
            Try the Demo
          </a>
        </div>
      )}
    </nav>
  );
}

/* ─── HERO ───────────────────────────────────────────────────────────────────── */
function HeroProductUI() {
  const [activeRow, setActiveRow] = useState(null);

  const decisions = [
    {
      question: "Build enterprise SSO now?",
      score: 83,
      verdict: "Build",
      verdictColor: "var(--green)",
      verdictBg: "rgba(22,163,74,0.07)",
      verdictBorder: "rgba(22,163,74,0.2)",
      sprint: "Sprint 14",
      status: "shipped",
    },
    {
      question: "Rebuild mobile onboarding?",
      score: 61,
      verdict: "Defer",
      verdictColor: "var(--amber)",
      verdictBg: "rgba(217,119,6,0.07)",
      verdictBorder: "rgba(217,119,6,0.2)",
      sprint: "Sprint 15",
      status: "deferred",
    },
    {
      question: "Add AI-generated changelogs?",
      score: 74,
      verdict: "Build",
      verdictColor: "var(--green)",
      verdictBg: "rgba(22,163,74,0.07)",
      verdictBorder: "rgba(22,163,74,0.2)",
      sprint: "Sprint 15",
      status: "in progress",
    },
    {
      question: "Launch public API v2?",
      score: 55,
      verdict: "Investigate",
      verdictColor: "var(--purple)",
      verdictBg: "rgba(124,58,237,0.07)",
      verdictBorder: "rgba(124,58,237,0.2)",
      sprint: "Sprint 16",
      status: "pending",
    },
  ];

  const statusDot = (s) => {
    const map = { shipped: "var(--green)", deferred: "var(--ink5)", "in progress": "var(--teal)", pending: "var(--amber)" };
    return map[s] || "var(--ink5)";
  };

  return (
    <div style={{
      background: "white",
      border: "1.5px solid var(--border)",
      borderRadius: 24,
      boxShadow: "var(--shadow-lg)",
      overflow: "hidden",
      animation: "float 5s ease-in-out infinite",
    }}>
      {/* Window chrome */}
      <div style={{ padding: "12px 16px", background: "var(--bg2)", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{ display: "flex", gap: 5 }}>
          {["#FF5F57","#FFBD2E","#28CA41"].map(c => (
            <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />
          ))}
        </div>
        <div style={{ flex: 1, textAlign: "center" }}>
          <span className="mono" style={{ fontSize: 11 }}>app.tricone.ai — Decision History</span>
        </div>
      </div>

      {/* Column headers */}
      <div style={{ padding: "8px 16px", background: "var(--bg2)", borderBottom: "1px solid var(--border)", display: "grid", gridTemplateColumns: "1fr 56px 72px 72px", gap: 8 }}>
        {["Decision", "Score", "Verdict", "Status"].map(h => (
          <span key={h} className="mono" style={{ fontSize: 9, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--ink5)" }}>{h}</span>
        ))}
      </div>

      {/* Rows */}
      <div>
        {decisions.map((d, i) => (
          <div
            key={i}
            onMouseEnter={() => setActiveRow(i)}
            onMouseLeave={() => setActiveRow(null)}
            style={{
              padding: "11px 16px",
              display: "grid",
              gridTemplateColumns: "1fr 56px 72px 72px",
              gap: 8,
              alignItems: "center",
              borderBottom: i < decisions.length - 1 ? "1px solid var(--border)" : "none",
              background: activeRow === i ? "var(--bg2)" : "white",
              transition: "background 0.15s",
              cursor: "default",
            }}
          >
            <span style={{ fontSize: 12, color: "var(--ink2)", fontWeight: 500, lineHeight: 1.4 }}>{d.question}</span>
            <span className="mono" style={{ fontSize: 13, fontWeight: 700, color: "var(--teal-dark)" }}>{d.score}</span>
            <span style={{
              fontSize: 11, fontWeight: 700, padding: "3px 8px", borderRadius: 20,
              background: d.verdictBg, border: `1px solid ${d.verdictBorder}`,
              color: d.verdictColor, textAlign: "center",
            }}>{d.verdict}</span>
            <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: statusDot(d.status), flexShrink: 0,
                animation: d.status === "in progress" ? "pulse 2s infinite" : "none" }} />
              <span style={{ fontSize: 11, color: "var(--ink5)", textTransform: "capitalize" }}>{d.status}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Footer bar */}
      <div style={{ padding: "10px 16px", background: "var(--bg2)", borderTop: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span className="mono" style={{ fontSize: 10, color: "var(--ink5)" }}>4 decisions · Sprint 14–16</span>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--teal)", animation: "pulse 2s infinite" }} />
          <span className="mono" style={{ fontSize: 10, color: "var(--teal-dark)" }}>Live</span>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section style={{ paddingTop: 128, paddingBottom: 100, background: "var(--bg)", overflow: "hidden" }}>
      <div className="container">
        <div className="two-col-hero" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
          {/* Left */}
          <div style={{ animation: "fadeUp 0.6s ease both" }}>
            <div className="tag" style={{ marginBottom: 24 }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--teal)", animation: "pulse 2s infinite" }} />
              Now in private beta
            </div>

            <h1 className="h1" style={{ marginBottom: 20 }}>
              Ship the<br />
              <span className="accent">right features.</span>
            </h1>

            <p className="body-xl" style={{ marginBottom: 36, maxWidth: 440 }}>
              Tricone supports product decisions as they evolve, with follow-ups, corrections, live changes, and team discussion built in, so teams get continuous intelligence instead of a one-off AI answer.
            </p>

            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a href="#demo" className="btn-primary" style={{ fontSize: 15 }}>
                Try the Demo <Icon.ArrowRight />
              </a>
              <a href="#how-it-works" className="btn-secondary" style={{ fontSize: 15 }}>
                See how it works
              </a>
            </div>
          </div>

          {/* Right: product UI */}
          <div style={{ animation: "fadeUp 0.6s 0.15s ease both" }}>
            <HeroProductUI />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── DEMO / PRODUCT PREVIEW ─────────────────────────────────────────────────── */
function Demo() {
  const [ref, visible] = useScrollReveal(0.2);

  const steps = [
    {
      num: "01",
      label: "Question",
      content: (
        <div style={{ padding: "14px 16px", background: "var(--bg2)", border: "1.5px solid var(--border)", borderRadius: 10, fontSize: 14, color: "var(--ink2)", fontWeight: 500, lineHeight: 1.5 }}>
          Should we build enterprise SSO now?
        </div>
      ),
    },
    {
      num: "02",
      label: "Metrics",
      content: (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {[
            { label: "ARR at risk", val: "$64k", color: "var(--red)" },
            { label: "Accounts blocked", val: "4", color: "var(--amber)" },
            { label: "Churn risk (30d)", val: "2 accounts", color: "var(--amber)" },
            { label: "Sprint capacity", val: "79/100", color: "var(--green)" },
          ].map((m, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "9px 12px", background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 8 }}>
              <span style={{ fontSize: 13, color: "var(--ink4)" }}>{m.label}</span>
              <span style={{ fontSize: 13, fontWeight: 700, color: m.color, fontFamily: "'JetBrains Mono', monospace" }}>{m.val}</span>
            </div>
          ))}
        </div>
      ),
    },
    {
      num: "03",
      label: "Evaluation",
      content: (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {[
            { name: "Financial Reality", score: 88 },
            { name: "Signal Strength", score: 82 },
            { name: "Execution Fit", score: 79 },
          ].map((p, i) => (
            <div key={i}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                <span style={{ fontSize: 13, color: "var(--ink3)", fontWeight: 500 }}>{p.name}</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: "var(--teal-dark)", fontFamily: "'JetBrains Mono', monospace" }}>{visible ? p.score : "—"}</span>
              </div>
              <div className="score-bar-track">
                <div className="score-bar-fill" style={{ width: visible ? `${p.score}%` : "0%", transition: `width 0.8s ${0.3 + i * 0.15}s ease` }} />
              </div>
            </div>
          ))}
        </div>
      ),
    },
    {
      num: "04",
      label: "Recommendation",
      content: (
        <div>
          <div style={{ padding: "14px 16px", background: "var(--teal-subtle)", border: "1.5px solid var(--teal-border)", borderRadius: 10, marginBottom: 10 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "var(--ink)", marginBottom: 6 }}>Build SSO this sprint.</div>
            <p style={{ fontSize: 13, color: "var(--ink3)", lineHeight: 1.55 }}>
              4 enterprise accounts are blocked on SSO. $64k ARR at risk. Team capacity confirmed at 79/100.
            </p>
          </div>
          <div style={{ padding: "10px 14px", background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12, color: "var(--ink4)", fontFamily: "'JetBrains Mono', monospace" }}>
            Confidence: 83/100 · Checkpoint: Day 14
          </div>
        </div>
      ),
    },
  ];

  return (
    <section id="demo" className="section" style={{ background: "var(--bg2)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <span className="label">Product preview</span>
          <h2 className="h2" style={{ marginBottom: 14 }}>See how Tricone works.</h2>
          <p className="body-lg" style={{ maxWidth: 480, margin: "0 auto" }}>
            A real question. Real metrics. A structured recommendation your team can act on.
          </p>
        </div>

        <div ref={ref} style={{ maxWidth: 860, margin: "0 auto" }}>
          {/* Browser frame */}
          <div style={{ background: "white", border: "1.5px solid var(--border)", borderRadius: 18, boxShadow: "var(--shadow-lg)", overflow: "hidden" }}>
            {/* Chrome bar */}
            <div style={{ padding: "12px 20px", background: "var(--bg2)", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ display: "flex", gap: 5 }}>
                {["#FF5F57","#FFBD2E","#28CA41"].map(c => (
                  <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />
                ))}
              </div>
              <div style={{ flex: 1, textAlign: "center" }}>
                <span className="mono" style={{ fontSize: 11 }}>app.tricone.ai — Decision Brief</span>
              </div>
            </div>

            {/* Steps grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", borderBottom: "1px solid var(--border)" }}>
              {steps.map((s, i) => (
                <div key={i} style={{ padding: "14px 16px", borderRight: i < 3 ? "1px solid var(--border)" : "none", background: i === 3 ? "var(--teal-subtle)" : "white" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                    <div style={{
                      width: 22, height: 22, borderRadius: 6,
                      background: i === 3 ? "var(--teal-grad)" : "var(--bg3)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 9, fontWeight: 800, color: i === 3 ? "white" : "var(--ink5)",
                      fontFamily: "'JetBrains Mono', monospace",
                    }}>{s.num}</div>
                    <span style={{ fontSize: 11, fontWeight: 700, color: i === 3 ? "var(--teal-dark)" : "var(--ink4)", textTransform: "uppercase", letterSpacing: "0.06em", fontFamily: "'JetBrains Mono', monospace" }}>{s.label}</span>
                  </div>
                  <div style={{ animation: visible ? `fadeUp 0.5s ${i * 0.1}s ease both` : "none", opacity: visible ? undefined : 0 }}>
                    {s.content}
                  </div>
                </div>
              ))}
            </div>

            {/* Execution plan */}
            <div style={{ padding: "16px 20px", background: "var(--bg2)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
              <div>
                <span style={{ fontSize: 11, fontWeight: 700, color: "var(--ink4)", textTransform: "uppercase", letterSpacing: "0.06em", fontFamily: "'JetBrains Mono', monospace" }}>Execution Plan</span>
                <p style={{ fontSize: 13, color: "var(--ink3)", marginTop: 3 }}>Auth layer + SAML integration · Sprint 1 · 2 engineers</p>
              </div>
              <a href="#" className="btn-primary" style={{ fontSize: 13, padding: "9px 16px" }}>
                Try with your data <Icon.ArrowRight />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── PROBLEM ────────────────────────────────────────────────────────────────── */
function Problem() {
  const [ref, visible] = useScrollReveal();

  const cards = [
    {
      icon: <Icon.Layers />,
      color: "#2DCFB3",
      bg: "rgba(45,207,179,0.07)",
      border: "rgba(45,207,179,0.2)",
      title: "Inputs are scattered.",
      body: "Metrics, roadmap, and team capacity live in different tools. There's no single place to evaluate a decision with all the context in view.",
    },
    {
      icon: <Icon.Target />,
      color: "#F59E0B",
      bg: "rgba(245,158,11,0.07)",
      border: "rgba(245,158,11,0.2)",
      title: "Success isn't defined.",
      body: "Teams build features without clear success criteria. When the feature ships, nobody knows whether it worked — or why.",
    },
    {
      icon: <Icon.Refresh />,
      color: "#7C3AED",
      bg: "rgba(124,58,237,0.07)",
      border: "rgba(124,58,237,0.2)",
      title: "Shipping is fast, learning is slow.",
      body: "Teams only find out if a feature worked after launch — and rarely trace outcomes back to the original decision.",
    },
  ];

  return (
    <section className="section" style={{ background: "var(--bg)" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <span className="label">The problem</span>
          <h2 className="h2" style={{ marginBottom: 14 }}>Most teams ship on instinct.</h2>
          <p className="body-lg" style={{ maxWidth: 480, margin: "0 auto" }}>
            Not because they lack data — but because there's no structured way to bring it together at the moment of decision.
          </p>
        </div>

        <div ref={ref} className="three-col" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
          {cards.map((c, i) => (
            <div
              key={i}
              className="card"
              style={{ animation: visible ? `fadeUp 0.5s ${i * 0.1}s ease both` : "none", opacity: visible ? undefined : 0 }}
            >
              <div style={{ width: 42, height: 42, borderRadius: 11, background: c.bg, border: `1px solid ${c.border}`, display: "flex", alignItems: "center", justifyContent: "center", color: c.color, marginBottom: 16 }}>
                {c.icon}
              </div>
              <h3 className="h3" style={{ marginBottom: 10, fontSize: 18 }}>{c.title}</h3>
              <p className="body">{c.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── HOW IT WORKS ───────────────────────────────────────────────────────────── */
function HowItWorks() {
  const [active, setActive] = useState(0);
  const timerRef = useRef(null);
  const [ref, visible] = useScrollReveal(0.2);

  const steps = [
    {
      num: "01",
      actor: "You",
      actorColor: "var(--ink4)",
      title: "Ask a question.",
      body: "Describe a strategic question or roadmap tradeoff in plain language. No templates, no special syntax. Just ask.",
      preview: (
        <div style={{ padding: "16px 18px", background: "var(--bg2)", border: "1.5px solid var(--border)", borderRadius: 12 }}>
          <div className="mono" style={{ marginBottom: 8, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.06em" }}>New Decision</div>
          <div style={{ padding: "12px 14px", background: "white", border: "1.5px solid var(--teal-border)", borderRadius: 8, fontSize: 14, color: "var(--ink2)", lineHeight: 1.5, fontWeight: 500 }}>
            Should we build enterprise SSO now?
            <span style={{ display: "inline-block", width: 2, height: 14, background: "var(--teal)", marginLeft: 2, verticalAlign: "middle", animation: "blink 1s infinite" }} />
          </div>
          <div style={{ marginTop: 10, display: "flex", gap: 6 }}>
            {["Metrics", "Roadmap", "Capacity"].map(t => (
              <span key={t} style={{ fontSize: 11, padding: "3px 9px", background: "var(--teal-subtle)", border: "1px solid var(--teal-border)", borderRadius: 20, color: "var(--teal-dark)", fontWeight: 600 }}>{t}</span>
            ))}
          </div>
        </div>
      ),
    },
    {
      num: "02",
      actor: "Tricone",
      actorColor: "var(--teal-dark)",
      title: "Evaluates across three dimensions.",
      body: "Tricone weighs your metrics, user signals, and team capacity automatically. Every dimension is scored. No shortcuts.",
      preview: (
        <div style={{ padding: "16px 18px", background: "var(--bg2)", border: "1.5px solid var(--border)", borderRadius: 12 }}>
          <div className="mono" style={{ marginBottom: 10, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.06em" }}>Evaluation</div>
          {[
            { name: "Financial Reality", score: 88 },
            { name: "Signal Strength", score: 82 },
            { name: "Execution Fit", score: 79 },
          ].map((p, i) => (
            <div key={i} style={{ marginBottom: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span style={{ fontSize: 13, color: "var(--ink3)", fontWeight: 500 }}>{p.name}</span>
                <span className="mono" style={{ fontSize: 12, fontWeight: 700, color: "var(--teal-dark)" }}>{p.score}</span>
              </div>
              <div className="score-bar-track">
                <div className="score-bar-fill" style={{ width: `${p.score}%` }} />
              </div>
            </div>
          ))}
        </div>
      ),
    },
    {
      num: "03",
      actor: "Tricone",
      actorColor: "var(--teal-dark)",
      title: "Returns a structured brief.",
      body: "You get a clear recommendation, a confidence score, the key signals behind it, and the risks of going the other way.",
      preview: (
        <div style={{ padding: "16px 18px", background: "var(--bg2)", border: "1.5px solid var(--border)", borderRadius: 12 }}>
          <div className="mono" style={{ marginBottom: 10, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.06em" }}>Decision Brief</div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12, padding: "12px 14px", background: "var(--teal-subtle)", border: "1px solid var(--teal-border)", borderRadius: 9 }}>
            <div style={{ fontSize: 36, fontWeight: 900, color: "var(--teal-dark)", letterSpacing: "-0.04em", lineHeight: 1 }}>83</div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: "var(--teal-dark)" }}>Confidence Score</div>
              <div style={{ fontSize: 11, color: "var(--ink5)" }}>out of 100</div>
            </div>
          </div>
          <p style={{ fontSize: 13, color: "var(--ink3)", lineHeight: 1.55 }}>Build SSO this sprint. 4 enterprise accounts blocked. $64k ARR at risk.</p>
        </div>
      ),
    },
    {
      num: "04",
      actor: "Tricone",
      actorColor: "var(--teal-dark)",
      title: "Stays in the loop.",
      body: "When priorities shift, new signals arrive, or the team changes course, Tricone re-checks the decision, surfaces corrections, and keeps the recommendation current.",
      preview: (
        <div style={{ padding: "16px 18px", background: "var(--bg2)", border: "1.5px solid var(--border)", borderRadius: 12 }}>
          <div className="mono" style={{ marginBottom: 10, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.06em" }}>Live Recheck — Today</div>
          {[
            { label: "New enterprise signals", val: "+2 accounts", good: true },
            { label: "Capacity change", val: "-1 engineer", good: true },
            { label: "Updated recommendation", val: "Build now", good: true },
          ].map((item, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: i < 2 ? "1px solid var(--border)" : "none" }}>
              <span style={{ fontSize: 13, color: "var(--ink4)" }}>{item.label}</span>
              <span className="mono" style={{ fontSize: 13, fontWeight: 700, color: "var(--green)" }}>{item.val}</span>
            </div>
          ))}
        </div>
      ),
    },
  ];

  useEffect(() => {
    if (!visible) return;
    timerRef.current = setInterval(() => {
      setActive(prev => (prev + 1) % steps.length);
    }, 3800);
    return () => clearInterval(timerRef.current);
  }, [visible]);

  return (
    <section id="how-it-works" className="section" style={{ background: "var(--bg2)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <span className="label">How it works</span>
          <h2 className="h2" style={{ marginBottom: 14 }}>You ask. Tricone does the rest.</h2>
          <p className="body-lg" style={{ maxWidth: 520, margin: "0 auto" }}>
            One question starts a continuous decision loop: scoring, recommendation, follow-up analysis, live corrections, and ongoing discussion as the situation changes.
          </p>
        </div>

        <div ref={ref} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "start" }} className="two-col">
          {/* Left: step list */}
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {steps.map((s, i) => (
              <div
                key={i}
                onClick={() => { setActive(i); clearInterval(timerRef.current); }}
                style={{
                  padding: "18px 20px",
                  borderRadius: 14,
                  cursor: "pointer",
                  background: active === i ? "white" : "transparent",
                  border: `1.5px solid ${active === i ? "var(--teal-border)" : "transparent"}`,
                  boxShadow: active === i ? "var(--shadow)" : "none",
                  transition: "all 0.25s",
                }}
              >
                <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                  <div className={`step-num${active === i ? " active" : ""}`}>{s.num}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                      <span style={{ fontSize: 10, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.06em", textTransform: "uppercase", color: s.actorColor, padding: "2px 7px", borderRadius: 20, background: i === 0 ? "rgba(107,107,107,0.07)" : "var(--teal-subtle)", border: `1px solid ${i === 0 ? "rgba(107,107,107,0.15)" : "var(--teal-border)"}` }}>{s.actor}</span>
                    </div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: "var(--ink)", marginBottom: active === i ? 8 : 0, letterSpacing: "-0.02em" }}>{s.title}</div>
                    {active === i && <p className="body">{s.body}</p>}
                  </div>
                </div>
                {active === i && (
                  <div style={{ marginTop: 14, height: 2, background: "var(--border)", borderRadius: 1, overflow: "hidden" }}>
                    <div key={`prog-${i}-${active}`} style={{ height: "100%", background: "var(--teal-grad)", animation: "progressBar 3.8s linear forwards" }} />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right: preview */}
          <div style={{ position: "sticky", top: 100 }}>
            <div key={active} style={{ animation: "fadeIn 0.3s ease both" }}>
              {steps[active].preview}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── FEATURES: CLARITY IN ONE VIEW ─────────────────────────────────────────── */
function Features() {
  const [ref, visible] = useScrollReveal();

  const dims = [
    {
      icon: <Icon.BarChart />,
      color: "#2DCFB3",
      bg: "rgba(45,207,179,0.07)",
      border: "rgba(45,207,179,0.2)",
      title: "Financial Reality",
      body: "How much revenue is at risk? What's the opportunity cost of not building this? Tricone anchors every decision in real numbers from your data.",
      signals: ["ARR at risk", "Pipeline blocked", "Opportunity cost"],
    },
    {
      icon: <Icon.Signal />,
      color: "#F59E0B",
      bg: "rgba(245,158,11,0.07)",
      border: "rgba(245,158,11,0.2)",
      title: "Signal Strength",
      body: "How strong is the user demand? Tricone evaluates signal quality — not just volume — to separate real urgency from noise.",
      signals: ["Account signal count", "Churn risk indicators", "Feature request weight"],
    },
    {
      icon: <Icon.Users />,
      color: "#7C3AED",
      bg: "rgba(124,58,237,0.07)",
      border: "rgba(124,58,237,0.2)",
      title: "Execution Fit",
      body: "Can the team actually ship this sprint? Tricone models team capacity and dependency risk to give you an honest execution score.",
      signals: ["Sprint capacity score", "Dependency risk", "Team load index"],
    },
  ];

  return (
    <section id="features" className="section" style={{ background: "var(--bg)" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <span className="label">Decision evaluation</span>
          <h2 className="h2" style={{ marginBottom: 14 }}>Clarity in one view.</h2>
          <p className="body-lg" style={{ maxWidth: 480, margin: "0 auto" }}>
            Three evaluation dimensions. Every decision runs through all three. No dimension skipped.
          </p>
        </div>

        <div ref={ref} className="three-col" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
          {dims.map((d, i) => (
            <div
              key={i}
              className="card"
              style={{ animation: visible ? `fadeUp 0.5s ${i * 0.1}s ease both` : "none", opacity: visible ? undefined : 0 }}
            >
              <div style={{ width: 44, height: 44, borderRadius: 12, background: d.bg, border: `1px solid ${d.border}`, display: "flex", alignItems: "center", justifyContent: "center", color: d.color, marginBottom: 18 }}>
                {d.icon}
              </div>
              <h3 className="h3" style={{ marginBottom: 10, fontSize: 18 }}>{d.title}</h3>
              <p className="body" style={{ marginBottom: 18 }}>{d.body}</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                {d.signals.map((s, j) => (
                  <div key={j} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 5, height: 5, borderRadius: "50%", background: d.color, flexShrink: 0 }} />
                    <span className="mono" style={{ fontSize: 11, color: "var(--ink5)" }}>{s}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── WHAT YOU GET ───────────────────────────────────────────────────────────── */
function WhatYouGet() {
  const [ref, visible] = useScrollReveal();

  const outputs = [
    {
      dot: "#2DCFB3",
      bg: "rgba(45,207,179,0.07)",
      border: "rgba(45,207,179,0.2)",
      title: "Recommendation",
      desc: "A clear, defensible path forward — not a list of options.",
      example: "Build SSO this sprint. 4 enterprise accounts blocked. $64k ARR at risk.",
    },
    {
      dot: "#F59E0B",
      bg: "rgba(245,158,11,0.07)",
      border: "rgba(245,158,11,0.2)",
      title: "Confidence Score",
      desc: "A 0–100 score reflecting how strong the signal is across all evaluation dimensions.",
      example: "83/100 — High confidence. Financial signal strong. Execution confirmed.",
    },
    {
      dot: "#DC2626",
      bg: "rgba(220,38,38,0.06)",
      border: "rgba(220,38,38,0.15)",
      title: "Risks & Tradeoffs",
      desc: "What you're deferring, what could go wrong, and what assumptions the recommendation depends on.",
      example: "Mobile app deferred to Q3. Risk: 2 mobile-first prospects may churn.",
    },
    {
      dot: "#7C3AED",
      bg: "rgba(124,58,237,0.07)",
      border: "rgba(124,58,237,0.2)",
      title: "Live Decision Loop",
      desc: "Follow-ups, corrections, re-scoring, and live analysis as priorities, signals, and constraints change.",
      example: "Mid-sprint update: confidence drops to 71. Delay API v2. Unblock SSO first.",
    },
  ];

  return (
    <section className="section" style={{ background: "var(--bg2)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: 72, alignItems: "center" }} className="two-col">
          {/* Left */}
          <div>
            <span className="label">What you get</span>
            <h2 className="h2" style={{ marginBottom: 18 }}>What Tricone gives you.</h2>
            <p className="body-lg" style={{ marginBottom: 28 }}>
              Every decision returns four structured outputs that stay live as the decision evolves, not a static chat response your team forgets after one answer.
            </p>
            <div style={{ padding: "16px 20px", background: "white", border: "1.5px solid var(--border)", borderRadius: 14 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "var(--ink)", marginBottom: 8 }}>Why this matters</div>
              <p className="body">
                Most AI PM tools answer a single prompt. Tricone stays with the decision through follow-ups, corrections, live analysis, and team discussion, so the intelligence stays useful after the first response.
              </p>
            </div>
          </div>

          {/* Right: 2x2 grid */}
          <div ref={ref} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {outputs.map((o, i) => (
              <div
                key={i}
                className="card"
                style={{ animation: visible ? `fadeUp 0.5s ${i * 0.1}s ease both` : "none", opacity: visible ? undefined : 0 }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: o.dot, flexShrink: 0 }} />
                  <span style={{ fontSize: 14, fontWeight: 700, color: "var(--ink)", letterSpacing: "-0.01em" }}>{o.title}</span>
                </div>
                <p className="body" style={{ marginBottom: 12, fontSize: 13 }}>{o.desc}</p>
                <div style={{ padding: "9px 12px", background: o.bg, border: `1px solid ${o.border}`, borderRadius: 8, fontSize: 12, color: "var(--ink3)", lineHeight: 1.5, fontStyle: "italic" }}>
                  "{o.example}"
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── WHO IT'S FOR ───────────────────────────────────────────────────────────── */
function WhoItsFor() {
  const [ref, visible] = useScrollReveal();

  const personas = [
    {
      icon: <Icon.Target />,
      color: "#2DCFB3",
      bg: "rgba(45,207,179,0.07)",
      border: "rgba(45,207,179,0.2)",
      title: "PMs running roadmap decisions",
      body: "You have data in five tools and a sprint planning meeting in two hours. Tricone gives you a structured frame before you walk in.",
      tags: ["Roadmap tradeoffs", "Sprint planning", "Stakeholder alignment"],
    },
    {
      icon: <Icon.Zap />,
      color: "#F59E0B",
      bg: "rgba(245,158,11,0.07)",
      border: "rgba(245,158,11,0.2)",
      title: "Founders making strategic product calls",
      body: "You're making build-vs-defer decisions with incomplete information, under time pressure, without a senior PM layer. Tricone is that layer.",
      tags: ["Build vs. defer", "Resource allocation", "Strategic clarity"],
    },
    {
      icon: <Icon.Users />,
      color: "#7C3AED",
      bg: "rgba(124,58,237,0.07)",
      border: "rgba(124,58,237,0.2)",
      title: "Lean teams without senior product leadership",
      body: "You know what to build. You need a structured process to evaluate, defend, and learn from those decisions at scale.",
      tags: ["Decision framework", "Team alignment", "Outcome tracking"],
    },
  ];

  return (
    <section id="who" className="section" style={{ background: "var(--bg)" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <span className="label">Who it's for</span>
          <h2 className="h2" style={{ marginBottom: 14 }}>Built for teams that ship.</h2>
          <p className="body-lg" style={{ maxWidth: 480, margin: "0 auto" }}>
            Tricone is for anyone making product decisions without a structured evaluation framework.
          </p>
        </div>

        <div ref={ref} className="three-col" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
          {personas.map((p, i) => (
            <div
              key={i}
              className="card"
              style={{ animation: visible ? `fadeUp 0.5s ${i * 0.1}s ease both` : "none", opacity: visible ? undefined : 0 }}
            >
              <div style={{ width: 44, height: 44, borderRadius: 12, background: p.bg, border: `1px solid ${p.border}`, display: "flex", alignItems: "center", justifyContent: "center", color: p.color, marginBottom: 18 }}>
                {p.icon}
              </div>
              <h3 className="h3" style={{ marginBottom: 10, fontSize: 18 }}>{p.title}</h3>
              <p className="body" style={{ marginBottom: 18 }}>{p.body}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {p.tags.map(tag => (
                  <span key={tag} style={{ fontSize: 11, fontWeight: 600, padding: "3px 9px", borderRadius: 20, background: p.bg, border: `1px solid ${p.border}`, color: p.color }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── FINAL CTA ──────────────────────────────────────────────────────────────── */
function FinalCTA() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);

  const submit = () => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(true);
      setTimeout(() => setError(false), 600);
      return;
    }
    setSubmitted(true);
  };

  return (
    <section style={{ background: "var(--bg2)", borderTop: "1px solid var(--border)", padding: "100px 24px" }}>
      <div style={{ maxWidth: 640, margin: "0 auto", textAlign: "center" }}>
        <div className="tag" style={{ marginBottom: 28 }}>
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--teal)", animation: "pulse 2s infinite" }} />
          Limited access · 25 teams this quarter
        </div>

        <h2 className="h2" style={{ marginBottom: 18, fontSize: "clamp(36px, 5vw, 56px)" }}>
          Try Tricone.
        </h2>

        <p className="body-xl" style={{ marginBottom: 44, maxWidth: 480, margin: "0 auto 44px" }}>
          We're working closely with a small cohort of product leaders to validate the system. If you're running real product decisions, we want to talk.
        </p>

        {!submitted ? (
          <div>
            <div style={{ display: "flex", gap: 10, justifyContent: "center", marginBottom: 16, flexWrap: "wrap" }}>
              <a href="#demo" className="btn-primary" style={{ fontSize: 15 }}>
                Try the Demo <Icon.ArrowRight />
              </a>
              <button onClick={submit} className="btn-secondary" style={{ fontSize: 15 }}>
                Join Waitlist
              </button>
            </div>
            <div style={{ display: "flex", gap: 8, maxWidth: 380, margin: "0 auto" }}>
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                onKeyDown={e => e.key === "Enter" && submit()}
                style={{
                  flex: 1, background: "white",
                  border: `1.5px solid ${error ? "var(--red)" : "var(--border2)"}`,
                  borderRadius: 10, padding: "11px 14px", fontSize: 14, color: "var(--ink)",
                  fontFamily: "'Inter', sans-serif", outline: "none",
                  animation: error ? "shake 0.3s ease" : "none",
                  transition: "border-color 0.2s",
                }}
              />
              <button onClick={submit} className="btn-primary" style={{ padding: "11px 18px", fontSize: 14 }}>
                Join
              </button>
            </div>
            <p className="body" style={{ marginTop: 12, fontSize: 12 }}>
              We prioritize PMs and founders actively running product roadmap decisions.
            </p>
          </div>
        ) : (
          <div style={{ display: "inline-flex", alignItems: "center", gap: 12, padding: "16px 24px", background: "var(--teal-subtle)", border: "1.5px solid var(--teal-border)", borderRadius: 14, animation: "fadeUp 0.4s ease both" }}>
            <div style={{ width: 28, height: 28, borderRadius: "50%", background: "var(--teal-grad)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon.Check />
            </div>
            <div style={{ textAlign: "left" }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: "var(--teal-dark)" }}>You're on the list.</div>
              <div className="body" style={{ fontSize: 13 }}>We'll reach out soon.</div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/* ─── FOOTER ─────────────────────────────────────────────────────────────────── */
function Footer() {
  const currentYear = new Date().getFullYear();
  const cols = [
    { title: "Product", links: ["How it works", "Features", "Demo", "Changelog"] },
    { title: "Company", links: ["About", "Blog", "Contact"] },
    { title: "Legal", links: ["Privacy", "Terms", "Security"] },
  ];

  return (
    <footer style={{ background: "var(--bg)", borderTop: "1px solid var(--border)", padding: "56px 24px 32px" }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr 1fr 1fr", gap: 48, marginBottom: 48 }} className="two-col">
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", marginBottom: 14 }}>
              <TriconeLogo height={32} />
            </div>
            <p className="body" style={{ maxWidth: 200, marginBottom: 20 }}>
              AI-assisted decision evaluation for product teams.
            </p>
            <div style={{ display: "flex", gap: 8 }}>
              {["Li", "X"].map(s => (
                <a key={s} href="#" style={{
                  width: 32, height: 32, borderRadius: 8, background: "var(--bg2)", border: "1px solid var(--border)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 11, fontWeight: 700, color: "var(--ink5)", textDecoration: "none",
                  transition: "border-color 0.15s, color 0.15s",
                }}
                  onMouseEnter={e => { e.target.style.borderColor = "var(--teal-border)"; e.target.style.color = "var(--teal-dark)"; }}
                  onMouseLeave={e => { e.target.style.borderColor = "var(--border)"; e.target.style.color = "var(--ink5)"; }}
                >{s}</a>
              ))}
            </div>
          </div>

          {cols.map(col => (
            <div key={col.title}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "var(--ink)", marginBottom: 16, letterSpacing: "0.07em", textTransform: "uppercase" }}>{col.title}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {col.links.map(link => (
                  <a key={link} href="#" style={{ fontSize: 13, color: "var(--ink4)", textDecoration: "none", transition: "color 0.15s" }}
                    onMouseEnter={e => e.target.style.color = "var(--ink)"}
                    onMouseLeave={e => e.target.style.color = "var(--ink4)"}
                  >{link}</a>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{ borderTop: "1px solid var(--border)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <span className="body" style={{ fontSize: 12 }}>© {currentYear} Tricone, Inc. All rights reserved.</span>
          <span className="body" style={{ fontSize: 12 }}>Ship the right features.</span>
        </div>
      </div>
    </footer>
  );
}

/* ─── APP ────────────────────────────────────────────────────────────────────── */
export default function TriconeMarketing() {
  return (
    <>
      <style>{CSS}</style>
      <Nav />
      <Hero />
      <Demo />
      <Problem />
      <HowItWorks />
      <Features />
      <WhatYouGet />
      <WhoItsFor />
      <FinalCTA />
      <Footer />
    </>
  );
}
