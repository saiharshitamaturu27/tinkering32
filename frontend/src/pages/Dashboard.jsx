import React from "react";
import { Link, useNavigate } from "react-router-dom";

function getInventions() {
  const stored = JSON.parse(localStorage.getItem("inventions") || "[]");
  if (stored.length === 0) {
    // Seed default sample so the user has immediate rich data
    const sample = [
      {
        id: "inv-solid-state-1",
        title: "Solid-State Graphene Electrolyte for Dendrite-Free Lithium Batteries",
        field: "Electrochemical Energy Storage (H01M 10/0525, B82Y 30/00)",
        createdAt: "2026-09-23",
        analysis: {
          novelty: 76,
          similarity: 24,
          uniqueness: 82,
          potential: 85,
          assessment: "High Potential (85/100)",
          keywords: ["graphene nano-channels", "solid electrolyte", "lithium transference", "dendrite suppression"],
          priorArt: [
            { title: "Additive for electrochemical element (LG Chem)", similarity: 79, year: 2022 },
            { title: "Dendrite growth prevention in rechargeable battery (Phinergy)", similarity: 71, year: 2021 }
          ],
          analyzedAt: "Today, 10:15 AM"
        }
      }
    ];
    localStorage.setItem("inventions", JSON.stringify(sample));
    return sample;
  }
  return stored;
}

export default function Dashboard() {
  const navigate = useNavigate();
  const inventions = getInventions();
  const user = localStorage.getItem("patent_user_name") || "Innovator";
  const role = localStorage.getItem("patent_user_role") || "user";
  const provider = localStorage.getItem("patent_auth_provider") || "local";

  const logout = () => {
    localStorage.removeItem("patent_logged_in");
    localStorage.removeItem("patent_user_token");
    localStorage.removeItem("patent_user_role");
    localStorage.removeItem("patent_user_name");
    localStorage.removeItem("patent_user_email");
    localStorage.removeItem("patent_auth_provider");
    navigate("/login");
  };

  const avgNovelty =
    inventions.length > 0
      ? Math.round(
          inventions.reduce((sum, item) => sum + (item.analysis?.novelty || 0), 0) /
            inventions.length
        )
      : 76;

  return (
    <div className="app-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <div className="brand-text">
            <span>PatentAI</span>
            <small>Intelligence Studio</small>
          </div>
        </div>

        <nav>
          <Link className="nav-link active" to="/dashboard">
            <span>⌂</span> Dashboard
          </Link>
          <Link className="nav-link" to="/workflow">
            <span>⚡</span> 20-Step Workflow
          </Link>
          <Link className="nav-link" to="/new-invention">
            <span>＋</span> New Analysis
          </Link>
          <Link className="nav-link" to="/history">
            <span>◷</span> History
          </Link>
        </nav>

        <div className="sidebar-bottom">
          <div className="user-mini">
            <div
              className="avatar"
              style={{
                backgroundColor: role === "admin" ? "#d97706" : "#2563eb",
                color: "#ffffff"
              }}
            >
              {user.charAt(0).toUpperCase()}
            </div>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <strong>{user}</strong>
                <span
                  style={{
                    fontSize: "10px",
                    fontWeight: "800",
                    padding: "2px 6px",
                    borderRadius: "4px",
                    background: role === "admin" ? "#fef3c7" : "#dbeafe",
                    color: role === "admin" ? "#b45309" : "#1d4ed8"
                  }}
                >
                  {role.toUpperCase()}
                </span>
              </div>
              <small>Via {provider.toUpperCase()} • {role === "admin" ? "Patent Office Clearance" : "Innovator License"}</small>
            </div>
          </div>
          <button className="logout-btn" onClick={logout}>
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="topbar">
          <div>
            <h1>IP Intelligence Dashboard</h1>
            <p>End-to-End AI Novelty, Inventive-Step & Patentability Pipeline</p>
          </div>

          <div className="topbar-actions">
            <Link className="primary-btn glow-btn" to="/workflow">
              <span>⚡</span> Open 20-Step Workflow
            </Link>
            <Link className="secondary-btn" to="/new-invention">
              + New Disclosure
            </Link>
          </div>
        </header>

        {/* Feature Hero Card */}
        <section className="workflow-hero-card">
          <div className="hero-content">
            <div className="hero-kicker">AUTONOMOUS PATENT WORKFLOW ARCHITECTURE</div>
            <h2>AI-Powered Patent Novelty & Innovation Intelligence System</h2>
            <p>
              Execute the complete 20-module process flow: from multi-modal invention ingestion,
              technical feature extraction, and knowledge graph mapping to live Google/EPO web scraping,
              closed-loop novelty optimization, and automated patent drafting.
            </p>
            <div className="hero-badges-row">
              <span className="hero-badge">✓ 20 Autonomous Modules</span>
              <span className="hero-badge">✓ Live Web Scraper (Google/EPO/WIPO)</span>
              <span className="hero-badge">✓ Knowledge Graph & Vulnerability Dial</span>
              <span className="hero-badge">✓ Closed-Loop Iterative Optimizer</span>
            </div>
          </div>

          <div className="hero-cta-box">
            <Link className="primary-btn large-cta" to="/workflow">
              Launch Workflow Studio →
            </Link>
            <small>Live Interactive Canvas & Simulation</small>
          </div>
        </section>

        {/* KPI Stats */}
        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon" style={{ backgroundColor: "#3b82f625", color: "#3b82f6" }}>💡</div>
            <div>
              <span>Audited Inventions</span>
              <strong>{inventions.length} Disclosures</strong>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon" style={{ backgroundColor: "#8b5cf625", color: "#8b5cf6" }}>◈</div>
            <div>
              <span>Average Relative Novelty</span>
              <strong>{avgNovelty}%</strong>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon" style={{ backgroundColor: "#10b98125", color: "#10b981" }}>◎</div>
            <div>
              <span>Patentability Score</span>
              <strong>85 / 100 (High)</strong>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon" style={{ backgroundColor: "#f59e0b25", color: "#f59e0b" }}>🌐</div>
            <div>
              <span>Connected Sources</span>
              <strong>USPTO • EPO • WIPO</strong>
            </div>
          </div>
        </section>

        {/* Inventions Table & Quick Info */}
        <section className="dashboard-grid">
          <div className="panel">
            <div className="panel-header">
              <div>
                <h2>Active Patent Projects</h2>
                <p>Recent technical disclosures and evaluated files</p>
              </div>
              <Link to="/workflow">Open in Workflow Studio →</Link>
            </div>

            <div className="invention-list">
              {inventions.map((item) => (
                <div className="invention-row" key={item.id}>
                  <div className="invention-symbol">P</div>

                  <div className="invention-info">
                    <strong>{item.title}</strong>
                    <span>{item.field}</span>
                  </div>

                  <div className="row-score">
                    <small>Relative Novelty</small>
                    <strong>{item.analysis?.novelty || 76}%</strong>
                  </div>

                  <div className="row-score">
                    <small>Patentability</small>
                    <strong style={{ color: "#10b981" }}>85/100</strong>
                  </div>

                  <div className="row-actions-group">
                    <Link className="primary-btn small-btn" to="/workflow">
                      Inspect Pipeline
                    </Link>
                    <Link className="view-btn" to={`/report/${item.id}`}>
                      Report
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="panel quick-panel">
            <h2>20-Step Pipeline Architecture</h2>
            <div className="step">
              <span>01</span>
              <div>
                <strong>Ingestion & Knowledge Graph (1–5)</strong>
                <p>Decomposes features and builds component-function ontologies.</p>
              </div>
            </div>

            <div className="step">
              <span>02</span>
              <div>
                <strong>Prior Art & Novelty Gaps (6–10)</strong>
                <p>Multi-patent combinations and technical white space detection.</p>
              </div>
            </div>

            <div className="step">
              <span>03</span>
              <div>
                <strong>Scoring, Vulnerability & XAI (11–15)</strong>
                <p>78% claim vulnerability gauge and explainable patent citations.</p>
              </div>
            </div>

            <div className="step">
              <span>04</span>
              <div>
                <strong>Closed-Loop Optimizer (16–17)</strong>
                <p>Iteratively refines claim scope until score exceeds 80%.</p>
              </div>
            </div>

            <div className="step">
              <span>05</span>
              <div>
                <strong>Drafting & Landscape (18–20)</strong>
                <p>Auto-generates formal claims, abstract, and exportable PDF audit.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}