import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import WorkflowMap from "../components/workflow/WorkflowMap";
import ModuleDetailModal from "../components/workflow/ModuleDetailModal";
import KnowledgeGraph from "../components/workflow/KnowledgeGraph";
import NoveltyGauge from "../components/workflow/NoveltyGauge";
import ClaimVulnerabilityChart from "../components/workflow/ClaimVulnerabilityChart";
import ClosedLoopOptimizer from "../components/workflow/ClosedLoopOptimizer";
import PatentLandscape from "../components/workflow/PatentLandscape";
import DraftingStudio from "../components/workflow/DraftingStudio";
import PatentScraperWidget from "../components/workflow/PatentScraperWidget";
import FolderArchitectureGuide from "../components/workflow/FolderArchitectureGuide";

export default function WorkflowStudio() {
  const navigate = useNavigate();
  const userName = localStorage.getItem("patent_user_name") || "Innovator";
  const userRole = localStorage.getItem("patent_user_role") || "user";
  const authProvider = localStorage.getItem("patent_auth_provider") || "local";

  const handleLogout = () => {
    localStorage.removeItem("patent_logged_in");
    localStorage.removeItem("patent_user_token");
    localStorage.removeItem("patent_user_role");
    localStorage.removeItem("patent_user_name");
    localStorage.removeItem("patent_user_email");
    localStorage.removeItem("patent_auth_provider");
    navigate("/login");
  };

  const [selectedModuleId, setSelectedModuleId] = useState(null);
  const [activeTab, setActiveTab] = useState("map"); // "map" | "studio" | "scraper"
  const [studioPhase, setStudioPhase] = useState(1);
  const [patentScore, setPatentScore] = useState(85);

  const [activeInvention, setActiveInvention] = useState({
    title: "Solid-State Graphene Electrolyte for Dendrite-Free Lithium Batteries",
    field: "Electrochemical Energy Storage (H01M 10/0525, B82Y 30/00)",
    abstract: "A high-performance solid-state lithium-metal battery employing an in-situ magnetically aligned graphene nano-channel matrix embedded within a cross-linked polymer electrolyte to eliminate dendritic puncture and enable room-temperature fast charging.",
  });

  const handlePatentScraped = (data) => {
    setActiveInvention({
      title: data.title || "Scraped Patent Document",
      field: data.classifications ? data.classifications.join(", ") : "Patent Classification",
      abstract: data.abstract || "Extracted specification details."
    });
    setActiveTab("studio");
  };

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
          <Link className="nav-link" to="/dashboard">
            <span>⌂</span> Dashboard
          </Link>
          <Link className="nav-link active" to="/workflow">
            <span>⚡</span> 20-Step Workflow
          </Link>
          <Link className="nav-link" to="/new-invention">
            <span>＋</span> New Invention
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
                background: userRole === "admin" ? "linear-gradient(135deg, #ec4899, #f97316)" : "linear-gradient(135deg, #f97316, #facc15)",
                color: "#070a12",
                fontWeight: "900"
              }}
            >
              {userName.charAt(0).toUpperCase()}
            </div>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <strong>{userName}</strong>
                <span
                  style={{
                    fontSize: "10px",
                    fontWeight: "800",
                    padding: "2px 8px",
                    borderRadius: "4px",
                    background: userRole === "admin" ? "rgba(236, 72, 153, 0.2)" : "rgba(250, 204, 21, 0.2)",
                    color: userRole === "admin" ? "#ec4899" : "#facc15",
                    border: userRole === "admin" ? "1px solid rgba(236, 72, 153, 0.4)" : "1px solid rgba(250, 204, 21, 0.4)"
                  }}
                >
                  {userRole.toUpperCase()}
                </span>
              </div>
              <small>Via {authProvider.toUpperCase()}</small>
            </div>
          </div>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </aside>

      {/* Main Studio Content */}
      <main className="main-content workflow-studio-main">
        {/* Top Control Header */}
        <header className="studio-topbar">
          <div className="studio-title-block">
            <div className="breadcrumb">IP Intelligence / End-to-End Pipeline</div>
            <h2>{activeInvention.title}</h2>
            <span className="field-tag">{activeInvention.field}</span>
          </div>

          <div className="studio-mode-toggle">
            <button
              className={`mode-btn ${activeTab === "map" ? "active" : ""}`}
              onClick={() => setActiveTab("map")}
            >
              <span>🗺️</span>
              <span>20-Module Process Map</span>
            </button>
            <button
              className={`mode-btn ${activeTab === "studio" ? "active" : ""}`}
              onClick={() => setActiveTab("studio")}
            >
              <span>🔬</span>
              <span>Interactive Studio</span>
            </button>
            <button
              className={`mode-btn ${activeTab === "scraper" ? "active" : ""}`}
              onClick={() => setActiveTab("scraper")}
            >
              <span>🌐</span>
              <span>Web Scraper (Domain/Patent)</span>
            </button>
            <button
              className={`mode-btn ${activeTab === "guide" ? "active" : ""}`}
              onClick={() => setActiveTab("guide")}
            >
              <span>📁</span>
              <span>Folder & Architecture Guide</span>
            </button>
          </div>
        </header>

        {/* View Mode 1: 20-Module Process Map */}
        {activeTab === "map" && (
          <div className="tab-pane-content">
            <WorkflowMap
              onSelectModule={(id) => setSelectedModuleId(id)}
              activeModuleId={selectedModuleId}
            />
          </div>
        )}

        {/* View Mode 2: Interactive Step-by-Step Studio */}
        {activeTab === "studio" && (
          <div className="tab-pane-content studio-workspace">
            {/* Phase Navigation Tabs */}
            <div className="phase-stepper-bar">
              <button
                className={`stepper-pill ${studioPhase === 1 ? "active" : ""}`}
                onClick={() => setStudioPhase(1)}
              >
                <span>Phase 1</span>
                <strong>Ingestion & Knowledge Graph (1-5)</strong>
              </button>
              <button
                className={`stepper-pill ${studioPhase === 2 ? "active" : ""}`}
                onClick={() => setStudioPhase(2)}
              >
                <span>Phase 2</span>
                <strong>Prior Art & Novelty Gaps (6-10)</strong>
              </button>
              <button
                className={`stepper-pill ${studioPhase === 3 ? "active" : ""}`}
                onClick={() => setStudioPhase(3)}
              >
                <span>Phase 3</span>
                <strong>Scoring & Vulnerability (11-15)</strong>
              </button>
              <button
                className={`stepper-pill ${studioPhase === 4 ? "active" : ""}`}
                onClick={() => setStudioPhase(4)}
              >
                <span>Phase 4</span>
                <strong>Closed-Loop Optimizer (16)</strong>
              </button>
              <button
                className={`stepper-pill ${studioPhase === 5 ? "active" : ""}`}
                onClick={() => setStudioPhase(5)}
              >
                <span>Phase 5</span>
                <strong>Drafting & Landscape (17-20)</strong>
              </button>
            </div>

            {/* PHASE 1: Ingestion & Knowledge Graph */}
            {studioPhase === 1 && (
              <div className="phase-grid-layout">
                <KnowledgeGraph invention={activeInvention} />
                <div className="phase-side-panel">
                  <div className="panel-card">
                    <h4>Module 2 & 3: Extracted Technical Semantics</h4>
                    <div className="semantic-pill-group">
                      <span className="sem-pill">Graphene Nano-Channel Matrix</span>
                      <span className="sem-pill">Cross-linked PEO Binder</span>
                      <span className="sem-pill">Electromagnetic Alignment (0.8T)</span>
                      <span className="sem-pill">Lithium Metal Substrate</span>
                    </div>
                    <div className="problem-solution-box">
                      <strong>Identified Problem:</strong>
                      <p>Dendritic short-circuits and interfacial resistance at high discharge rates.</p>
                      <strong>Identified Technical Effect:</strong>
                      <p>Directional ion mobility increased by 420%; eliminates hotspot thermal runaway.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* PHASE 2: Prior Art & Gap Analysis */}
            {studioPhase === 2 && (
              <div className="phase-grid-layout">
                <div className="panel-card full-width">
                  <div className="panel-card-header">
                    <div>
                      <span className="stage-tag stage-tag-emerald">MODULES 6–10</span>
                      <h3>Prior-Art Comparison & Novelty Gap Matrix</h3>
                    </div>
                    <span className="patent-count-tag">18 Retrieved Matches</span>
                  </div>

                  <table className="feature-comparison-table">
                    <thead>
                      <tr>
                        <th>Your Technical Limitation</th>
                        <th>US10490852 (LG Chem)</th>
                        <th>EP3891823 (Phinergy)</th>
                        <th>Novelty Gap Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><strong>[F1] Magnetically oriented nano-channels</strong></td>
                        <td><span className="match-tag red">Anticipated (Random)</span></td>
                        <td><span className="match-tag yellow">Partial Overlap</span></td>
                        <td><span className="gap-tag green">Novel White Space ✓</span></td>
                      </tr>
                      <tr>
                        <td><strong>[F2] Zero organic liquid co-solvent</strong></td>
                        <td><span className="match-tag red">Disclosed</span></td>
                        <td><span className="match-tag green">Not Found</span></td>
                        <td><span className="gap-tag green">Distinct Embodiment ✓</span></td>
                      </tr>
                      <tr>
                        <td><strong>[F3] Transference number tLi+ &gt;= 0.85</strong></td>
                        <td><span className="match-tag yellow">tLi+ = 0.52 max</span></td>
                        <td><span className="match-tag yellow">tLi+ = 0.61 max</span></td>
                        <td><span className="gap-tag green">Significant Leap (+39%) ✓</span></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* PHASE 3: Scoring & Vulnerability */}
            {studioPhase === 3 && (
              <div className="phase-dual-grid">
                <NoveltyGauge score={76} />
                <ClaimVulnerabilityChart vulnerability={78} />
              </div>
            )}

            {/* PHASE 4: Closed-Loop Optimizer */}
            {studioPhase === 4 && (
              <div className="phase-grid-layout">
                <ClosedLoopOptimizer
                  onOptimizationComplete={(score) => setPatentScore(score)}
                />
              </div>
            )}

            {/* PHASE 5: Drafting, Landscape & Final Deliverables */}
            {studioPhase === 5 && (
              <div className="phase-stack-layout">
                <div className="patentability-hero-banner">
                  <div className="score-big-circle">
                    <strong>{patentScore}</strong>
                    <small>/ 100</small>
                  </div>
                  <div className="score-hero-details">
                    <span className="rating-badge high">Patentability Score: 85/100 (HIGH READINESS)</span>
                    <h3>Ready for Patent Office Filing (USPTO / EPO / PCT)</h3>
                    <p>Novelty and non-obviousness criteria satisfied after Closed-Loop feature refinement.</p>
                  </div>
                </div>

                <PatentLandscape />
                <DraftingStudio inventionTitle={activeInvention.title} />
              </div>
            )}
          </div>
        )}

        {/* View Mode 3: Live Web Scraper */}
        {activeTab === "scraper" && (
          <div className="tab-pane-content">
            <PatentScraperWidget onPatentScraped={handlePatentScraped} />
          </div>
        )}

        {/* View Mode 4: Folder & Architecture Guide */}
        {activeTab === "guide" && (
          <div className="tab-pane-content">
            <FolderArchitectureGuide />
          </div>
        )}

        {/* Module Detail Inspector Modal */}
        {selectedModuleId && (
          <ModuleDetailModal
            moduleId={selectedModuleId}
            onClose={() => setSelectedModuleId(null)}
            onNavigateToModule={(id) => setSelectedModuleId(id)}
          />
        )}
      </main>
    </div>
  );
}
