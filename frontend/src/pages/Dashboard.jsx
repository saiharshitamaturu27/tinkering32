import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import NoveltyXSidebar from "../components/layout/NoveltyXSidebar";
import NoveltyXTopBar from "../components/layout/NoveltyXTopBar";

export default function Dashboard() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [timeFilter, setTimeFilter] = useState("7D");

  // Read real saved inventions or empty state
  const inventions = (() => {
    try {
      return JSON.parse(localStorage.getItem("inventions") || "[]");
    } catch (_) {
      return [];
    }
  })();

  const rawName = localStorage.getItem("patent_user_name");
  const username = rawName && rawName !== "Harshita" ? rawName : (localStorage.getItem("patent_user_email") ? localStorage.getItem("patent_user_email").split("@")[0] : "Innovator");
  const totalCount = inventions.length;

  const avgPotential = totalCount > 0
    ? Math.round(inventions.reduce((s, i) => s + (i.analysis?.potential || 85), 0) / totalCount)
    : "--";

  const avgNovelty = totalCount > 0
    ? Math.round(inventions.reduce((s, i) => s + (i.analysis?.novelty || 76), 0) / totalCount)
    : "--";

  return (
    <div className="noveltyx-root">
      {/* Sidebar with Dashboard Marked Active */}
      <NoveltyXSidebar />

      {/* Main Content Wrap */}
      <div className="noveltyx-main-wrap">
        {/* TopBar with Search and User Credentials */}
        <NoveltyXTopBar 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          activePage="Dashboard"
        />

        {/* Dashboard Main Workspace */}
        <div className="dash-main-container">
          {/* HERO SECTION */}
          <div className="dash-hero-grid">
            <div className="dash-hero-left">
              <div>
                <p className="dash-welcome-text">Welcome back, {username} 👋</p>
                <h1 className="dash-headline-bold">
                  <span className="dash-word-cyan">Analyze.</span>{" "}
                  <span className="dash-word-teal">Compare.</span>{" "}
                  <span className="dash-word-pink">Discover.</span>
                </h1>
                <p className="dash-subtext">
                  AI-powered insights to check patent novelty, find potential and stay ahead in innovation.
                </p>
              </div>

              {/* Glowing Neon Brain Bulb Graphic */}
              <div className="dash-hero-graphic-wrap">
                <svg width="110" height="95" viewBox="0 0 110 95" fill="none">
                  <defs>
                    <linearGradient id="bulbGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#38bdf8" />
                      <stop offset="50%" stopColor="#a855f7" />
                      <stop offset="100%" stopColor="#ec4899" />
                    </linearGradient>
                    <filter id="dashBulbGlow" x="-30%" y="-30%" width="160%" height="160%">
                      <feGaussianBlur stdDeviation="3" result="blur" />
                      <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>
                  </defs>

                  {/* Brain Bulb Contour */}
                  <path
                    d="M55 12C38 12 28 24 28 38C28 48 35 56 42 62V72H68V62C75 56 82 48 82 38C82 24 72 12 55 12Z"
                    stroke="url(#bulbGrad)"
                    strokeWidth="2.5"
                    fill="rgba(168, 85, 247, 0.08)"
                    filter="url(#dashBulbGlow)"
                  />

                  {/* Internal Brain Synaptic Paths */}
                  <path d="M44 26C38 30 38 42 44 48" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
                  <path d="M66 26C72 30 72 42 66 48" stroke="#ec4899" strokeWidth="2" strokeLinecap="round" />
                  <line x1="55" y1="22" x2="55" y2="52" stroke="#facc15" strokeWidth="2" strokeLinecap="round" />

                  {/* Orbital Glowing Rings */}
                  <ellipse cx="55" cy="42" rx="46" ry="14" stroke="#22d3ee" strokeWidth="1.2" strokeDasharray="4 4" transform="rotate(-15 55 42)" opacity="0.75" />

                  {/* AI Chip Badge */}
                  <rect x="42" y="74" width="26" height="14" rx="4" fill="#ec4899" />
                  <text x="49" y="85" fill="#ffffff" fontSize="10" fontWeight="900" fontFamily="sans-serif">AI</text>
                </svg>
              </div>
            </div>

            {/* Quick Insights Card (Top Right) */}
            <div className="dash-quick-insights-card hover-glow-cyan">
              <h4 className="insights-card-title">Quick Insights</h4>
              <div className="insights-bullets-col">
                <div className="insight-bullet-row">
                  <span className="insight-check-badge">✓</span>
                  <span>Semantic Analysis</span>
                </div>
                <div className="insight-bullet-row">
                  <span className="insight-check-badge">✓</span>
                  <span>Feature Comparison</span>
                </div>
                <div className="insight-bullet-row">
                  <span className="insight-check-badge green">✓</span>
                  <span>Novelty Score</span>
                </div>
              </div>
            </div>
          </div>

          {/* 4 TOP KPI METRIC CARDS */}
          <div className="dash-kpis-row">
            {/* Card 1: Total Analyses */}
            <div className="dash-kpi-card blue-kpi hover-glow-cyan" onClick={() => navigate("/history")}>
              <div className="kpi-top-row">
                <div className="kpi-circle-icon blue">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                    <polyline points="14 2 14 8 20 8"></polyline>
                    <line x1="16" y1="13" x2="8" y2="13"></line>
                    <line x1="16" y1="17" x2="8" y2="17"></line>
                  </svg>
                </div>
                <span className="kpi-title-text">Total Analyses</span>
              </div>
              <div className="kpi-value-big">{totalCount}</div>
              <span className="kpi-subtext-muted">-- 0% vs. last 7 days</span>
            </div>

            {/* Card 2: Potential Score Avg. */}
            <div className="dash-kpi-card green-kpi hover-glow-green">
              <div className="kpi-top-row">
                <div className="kpi-circle-icon green">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="12" y1="2" x2="12" y2="6"></line>
                    <line x1="12" y1="18" x2="12" y2="22"></line>
                    <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line>
                    <line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line>
                    <line x1="2" y1="12" x2="6" y2="12"></line>
                    <line x1="18" y1="12" x2="22" y2="12"></line>
                    <line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line>
                    <line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line>
                  </svg>
                </div>
                <span className="kpi-title-text">Potential Score Avg.</span>
              </div>
              <div className="kpi-value-big">{avgPotential}</div>
              <span className="kpi-subtext-muted">-- 0% vs. last 7 days</span>
            </div>

            {/* Card 3: Novelty Score Avg. */}
            <div className="dash-kpi-card purple-kpi hover-glow-purple">
              <div className="kpi-top-row">
                <div className="kpi-circle-icon purple">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                  </svg>
                </div>
                <span className="kpi-title-text">Novelty Score Avg.</span>
              </div>
              <div className="kpi-value-big">{avgNovelty}</div>
              <span className="kpi-subtext-muted">-- 0% vs. last 7 days</span>
            </div>

            {/* Card 4: Processing Time */}
            <div className="dash-kpi-card amber-kpi hover-glow-yellow">
              <div className="kpi-top-row">
                <div className="kpi-circle-icon amber">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                  </svg>
                </div>
                <span className="kpi-title-text">Processing Time</span>
              </div>
              <div className="kpi-value-big">0 min</div>
              <span className="kpi-subtext-muted">-- min vs. last 7 days</span>
            </div>
          </div>

          {/* MIDDLE SECTION (ANALYSIS OVERVIEW, SCORE DISTRIBUTION, QUICK ACTIONS) */}
          <div className="dash-middle-grid">
            {/* 1. Analysis Overview Cosmic Wave */}
            <div className="dash-panel-card hover-glow-cyan">
              <div className="dash-panel-header">
                <h3 className="panel-header-title">Analysis Overview</h3>
                <div className="time-pills-group">
                  <button 
                    type="button" 
                    className={`time-pill-btn ${timeFilter === "7D" ? "active" : ""}`}
                    onClick={() => setTimeFilter("7D")}
                  >
                    7D
                  </button>
                  <button 
                    type="button" 
                    className={`time-pill-btn ${timeFilter === "30D" ? "active" : ""}`}
                    onClick={() => setTimeFilter("30D")}
                  >
                    30D
                  </button>
                  <button 
                    type="button" 
                    className={`time-pill-btn ${timeFilter === "90D" ? "active" : ""}`}
                    onClick={() => setTimeFilter("90D")}
                  >
                    90D
                  </button>
                </div>
              </div>

              {/* Cosmic Wave Line Chart Area */}
              <div className="analysis-wave-chart">
                <div className="chart-y-axis">
                  <span>100</span>
                  <span>75</span>
                  <span>50</span>
                  <span>25</span>
                  <span>0</span>
                </div>

                <div className="chart-center-empty-state">
                  <h5>• Awaiting Your First Discovery •</h5>
                  <p>• No analysis data available</p>
                </div>

                {/* Neon Baseline Tracking Line */}
                <div className="chart-neon-tracking-line">
                  <span className="tracking-dot"></span>
                  <span className="tracking-dot"></span>
                  <span className="tracking-dot"></span>
                  <span className="tracking-dot"></span>
                  <span className="tracking-dot"></span>
                </div>
              </div>

              {/* Chart Legend */}
              <div className="chart-legend-row">
                <div className="chart-legend-item">
                  <span className="leg-dot blue"></span>
                  <span>Potential Score</span>
                </div>
                <div className="chart-legend-item">
                  <span className="leg-dot pink"></span>
                  <span>Novelty Score</span>
                </div>
                <div className="chart-legend-item">
                  <span className="leg-dot cyan"></span>
                  <span>Similarity Score</span>
                </div>
              </div>
            </div>

            {/* 2. Score Distribution Radial Gauge */}
            <div className="dash-panel-card hover-glow-purple">
              <div className="dash-panel-header">
                <h3 className="panel-header-title">Score Distribution</h3>
              </div>

              <div className="distribution-gauge-wrap">
                <div className="radial-gauge-circle">
                  <span className="radial-score-center">{totalCount}</span>
                  <span className="radial-score-label">No Data</span>
                </div>

                <div className="distribution-legend-col">
                  <div className="dist-leg-item">
                    <span className="leg-dot cyan"></span>
                    <span>High (80-100) 0%</span>
                  </div>
                  <div className="dist-leg-item">
                    <span className="leg-dot pink"></span>
                    <span>Medium (50-79) 0%</span>
                  </div>
                  <div className="dist-leg-item">
                    <span className="leg-dot blue"></span>
                    <span>Low (0-49) 0%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Quick Actions */}
            <div className="dash-panel-card hover-glow-cyan">
              <div className="dash-panel-header">
                <h3 className="panel-header-title" style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <span>⚡</span> Quick Actions
                </h3>
              </div>

              <div className="quick-actions-list">
                <Link to="/new-invention" className="action-btn-primary">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="17 8 12 3 7 8"></polyline>
                    <line x1="12" y1="3" x2="12" y2="15"></line>
                  </svg>
                  <span>Upload Patent Document</span>
                </Link>

                <Link to="/new-invention" className="action-btn-secondary">
                  <span>🔍</span> Start New Analysis
                </Link>

                <Link to="/compare" className="action-btn-secondary">
                  <span>⚖️</span> Compare Patents
                </Link>

                <Link to="/workflow" className="action-btn-secondary">
                  <span>🚀</span> Explore Tools
                </Link>
              </div>
            </div>
          </div>

          {/* BOTTOM SECTION (RECENT ANALYSES TABLE & RECENT ACTIVITY) */}
          <div className="dash-bottom-grid">
            {/* Recent Analyses Table */}
            <div className="recent-analyses-table-card hover-glow-cyan">
              <div className="dash-panel-header">
                <h3 className="panel-header-title">Recent Analyses</h3>
                <Link to="/history" className="view-all-link">View All →</Link>
              </div>

              <div className="table-header-row">
                <span>Patent Title</span>
                <span>Potential Score</span>
                <span>Novelty Score</span>
                <span>Status</span>
                <span>Date</span>
                <span>Actions</span>
              </div>

              {inventions.length > 0 ? (
                <div>
                  {inventions.slice(0, 4).map((inv) => (
                    <div 
                      key={inv.id} 
                      className="table-header-row" 
                      style={{ color: "#cbd5e1", textTransform: "none", alignItems: "center", cursor: "pointer", borderBottom: "1px solid rgba(255,255,255,0.04)" }}
                      onClick={() => navigate(`/analysis/${inv.id}`)}
                    >
                      <strong style={{ color: "#ffffff", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", paddingRight: "10px" }}>
                        {inv.title}
                      </strong>
                      <span style={{ color: "#38bdf8", fontWeight: "700" }}>{inv.analysis?.potential || 85}%</span>
                      <span style={{ color: "#34d399", fontWeight: "700" }}>{inv.analysis?.novelty || 76}%</span>
                      <span className="status-completed-pill">Completed</span>
                      <span style={{ color: "#64748b", fontSize: "11px" }}>{inv.createdAt}</span>
                      <button type="button" className="action-btn-secondary" style={{ padding: "4px 8px", fontSize: "11px" }}>View</button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="table-empty-row">
                  <div className="empty-folders-icon">
                    📁
                  </div>
                  <div className="empty-folders-text">
                    <h5>No recent analyses found</h5>
                    <p>• Your journey starts here</p>
                  </div>
                </div>
              )}
            </div>

            {/* Recent Activity Stream */}
            <div className="recent-activity-card hover-glow-purple">
              <div className="dash-panel-header">
                <h3 className="panel-header-title" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span>🕒</span> Recent Activity
                </h3>
                <div className="activity-status-dots">
                  <span className="act-dot green"></span>
                  <span className="act-dot yellow"></span>
                  <span className="act-dot red"></span>
                </div>
              </div>

              <div className="activity-empty-box">
                <strong>Digital Horizon Clear</strong>
                <p>Your activity stream is empty</p>
              </div>

              {/* Decorative 4-Point Sparkle Star */}
              <div className="sparkle-icon-deco" style={{ opacity: 0.35 }}>
                <svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}