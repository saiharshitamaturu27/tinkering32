import React, { useState, useEffect } from "react";
import { MODULE_DEFINITIONS } from "./ModuleDetailModal";

export default function WorkflowMap({ onSelectModule, activeModuleId }) {
  const [activeStep, setActiveStep] = useState(null);
  const [isSimulating, setIsSimulating] = useState(false);
  const [filterCategory, setFilterCategory] = useState("all");
  const [simLog, setSimLog] = useState("");

  const categories = [
    { id: "all", label: "All 20 Modules" },
    { id: "Ingestion", label: "1-5: Ingestion & Knowledge Graph" },
    { id: "Prior Art", label: "6-10: Prior Art & Gap Engines" },
    { id: "Scoring", label: "11-15: Scoring & Explainable AI" },
    { id: "Optimization", label: "16-17: Optimization & Assessment" },
    { id: "Deliverables", label: "18-20: Landscape & Drafting" },
  ];

  const dataSources = [
    { name: "Google Patents", icon: "🌐", type: "Global Full-Text" },
    { name: "USPTO", icon: "🇺🇸", type: "US Patent & Trademark" },
    { name: "WIPO PATENTSCOPE", icon: "🌍", type: "PCT International" },
    { name: "EPO", icon: "🇪🇺", type: "European Patent Office" },
    { name: "JPO", icon: "🇯🇵", type: "Japan Patent Office" },
    { name: "CNIPA", icon: "🇨🇳", type: "China National IP Admin" },
    { name: "Local Patent Database", icon: "🗄️", type: "Dense Vector Index" }
  ];

  // Simulation execution
  useEffect(() => {
    let timer;
    if (isSimulating) {
      let current = 1;
      setActiveStep(1);
      setSimLog(`[Step 1/20] Ingestion initialized. Processing invention specification...`);

      timer = setInterval(() => {
        current += 1;
        if (current <= 20) {
          setActiveStep(current);
          const mod = MODULE_DEFINITIONS[current];
          setSimLog(`[Step ${current}/20] Executing ${mod.title}...`);
        } else {
          setIsSimulating(false);
          setSimLog("End-to-end pipeline run finished with 85/100 Patentability readiness!");
          clearInterval(timer);
        }
      }, 1400);
    }

    return () => clearInterval(timer);
  }, [isSimulating]);

  const handleStartSimulation = () => {
    setIsSimulating(true);
  };

  const handleStopSimulation = () => {
    setIsSimulating(false);
    setActiveStep(null);
    setSimLog("Simulation aborted.");
  };

  const isModuleVisible = (cat) => {
    if (filterCategory === "all") return true;
    if (filterCategory === "Optimization" && (cat === "Optimization" || cat === "Patentability")) return true;
    if (filterCategory === "Deliverables" && (cat === "Analytics" || cat === "Drafting" || cat === "Deliverables")) return true;
    return filterCategory === cat;
  };

  const renderModuleCard = (id, badgeContent = null) => {
    const mod = MODULE_DEFINITIONS[id];
    if (!mod) return null;
    const isVisible = isModuleVisible(mod.category);
    const isStepActive = activeStep === id || activeModuleId === id;

    return (
      <div
        key={id}
        onClick={() => onSelectModule && onSelectModule(id)}
        className={`workflow-card module-${id} ${isStepActive ? "active-step" : ""} ${!isVisible ? "faded-step" : ""}`}
        style={{
          borderTop: `4px solid ${mod.color}`,
        }}
      >
        <div className="card-top">
          <div className="module-number-pill" style={{ backgroundColor: `${mod.color}25`, color: mod.color }}>
            #{id}
          </div>
          <span className="card-badge">{mod.badge}</span>
        </div>

        <h4 className="card-title">{mod.title.replace(/^\d+\.\s*/, "")}</h4>

        <ul className="card-bullets">
          {mod.features.slice(0, 3).map((feat, idx) => (
            <li key={idx}>• {feat.split("(")[0]}</li>
          ))}
        </ul>

        {badgeContent && <div className="card-special-widget">{badgeContent}</div>}

        <div className="card-hover-footer">
          <span>Click to Inspect</span>
          <span className="arrow-icon">→</span>
        </div>

        {isStepActive && <div className="pulse-indicator" style={{ backgroundColor: mod.color }}></div>}
      </div>
    );
  };

  return (
    <div className="workflow-diagram-container">
      {/* Header Banner */}
      <div className="workflow-banner">
        <div className="banner-text">
          <span className="banner-kicker">AUTONOMOUS INTELLECTUAL PROPERTY PIPELINE</span>
          <h1>AI-POWERED PATENT NOVELTY & INNOVATION INTELLIGENCE SYSTEM</h1>
          <p className="banner-subtitle">COMPLETE END-TO-END PROCESS FLOW ARCHITECTURE</p>
        </div>

        <div className="banner-actions">
          {!isSimulating ? (
            <button className="primary-btn glow-btn" onClick={handleStartSimulation}>
              <span className="btn-icon">⚡</span>
              <span>Simulate End-to-End Run</span>
            </button>
          ) : (
            <button className="danger-btn glow-btn" onClick={handleStopSimulation}>
              <span className="btn-icon">⏹</span>
              <span>Stop Simulation</span>
            </button>
          )}
        </div>
      </div>

      {/* Category filter bar & live telemetry ticker */}
      <div className="workflow-filter-strip">
        <div className="filter-buttons">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`filter-btn ${filterCategory === cat.id ? "active" : ""}`}
              onClick={() => setFilterCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {isSimulating && (
          <div className="live-telemetry-badge">
            <span className="live-dot"></span>
            <span>{simLog}</span>
          </div>
        )}
      </div>

      {/* Main Flow Canvas */}
      <div className="workflow-canvas">
        {/* ROW 1: MODULES 1 to 5 */}
        <div className="stage-header">
          <span className="stage-tag stage-tag-blue">PHASE 1</span>
          <h3>INVENTION INGESTION, STRUCTURAL UNDERSTANDING & RETRIEVAL</h3>
        </div>

        <div className="workflow-row-grid grid-5">
          {renderModuleCard(1, (
            <div className="mini-badges">
              <span className="mini-tag">TXT</span>
              <span className="mini-tag">PDF</span>
              <span className="mini-tag">CAD/PNG</span>
            </div>
          ))}
          {renderModuleCard(2)}
          {renderModuleCard(3)}
          {renderModuleCard(4, (
            <div className="mini-graph-preview">
              <svg width="60" height="24" viewBox="0 0 60 24">
                <circle cx="10" cy="12" r="5" fill="#8b5cf6" />
                <circle cx="30" cy="6" r="4" fill="#3b82f6" />
                <circle cx="50" cy="16" r="5" fill="#10b981" />
                <line x1="15" y1="12" x2="26" y2="7" stroke="#64748b" strokeWidth="1.5" />
                <line x1="34" y1="8" x2="45" y2="14" stroke="#64748b" strokeWidth="1.5" />
              </svg>
            </div>
          ))}
          {renderModuleCard(5)}
        </div>

        {/* DATA SOURCES STRIP */}
        <div className="data-sources-container">
          <div className="data-sources-header">
            <span className="pulse-dot"></span>
            <span>CONNECTED GLOBAL PATENT DATA SOURCES & REGISTRIES</span>
          </div>
          <div className="data-sources-grid">
            {dataSources.map((ds, idx) => (
              <div key={idx} className="source-pill">
                <span className="source-icon">{ds.icon}</span>
                <div className="source-meta">
                  <strong>{ds.name}</strong>
                  <small>{ds.type}</small>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ROW 2: MODULES 6 to 10 */}
        <div className="stage-header">
          <span className="stage-tag stage-tag-emerald">PHASE 2</span>
          <h3>PRIOR-ART DEEP ANALYSIS & NOVELTY GAP DETECTION</h3>
        </div>

        <div className="workflow-row-grid grid-5">
          {renderModuleCard(6)}
          {renderModuleCard(7)}
          {renderModuleCard(8)}
          {renderModuleCard(9)}
          {renderModuleCard(10)}
        </div>

        {/* ROW 3: MODULES 11 to 15 */}
        <div className="stage-header">
          <span className="stage-tag stage-tag-purple">PHASE 3</span>
          <h3>QUANTITATIVE SCORING, VULNERABILITY & EXPLAINABLE AI</h3>
        </div>

        <div className="workflow-row-grid grid-5">
          {renderModuleCard(11, (
            <div className="mini-meter-gauge">
              <div className="meter-label">Relative Novelty</div>
              <div className="meter-bar">
                <div className="meter-fill" style={{ width: "76%", backgroundColor: "#9333ea" }}></div>
              </div>
              <span className="meter-val">76%</span>
            </div>
          ))}
          {renderModuleCard(12, (
            <div className="mini-flow-steps">
              <span>Problem</span>
              <span>→</span>
              <span>Solution</span>
              <span>→</span>
              <span>Effect</span>
            </div>
          ))}
          {renderModuleCard(13, (
            <div className="mini-vulnerability-box">
              <span className="vuln-ring">78%</span>
              <span className="vuln-text">Claim Vulnerability</span>
            </div>
          ))}
          {renderModuleCard(14, (
            <div className="mini-evidence-tag">
              Evidence from Patents
            </div>
          ))}
          {renderModuleCard(15)}
        </div>

        {/* ROW 4: MODULES 16 & 17 (CLOSED LOOP & PATENTABILITY) */}
        <div className="stage-header">
          <span className="stage-tag stage-tag-red">PHASE 4</span>
          <h3>CLOSED-LOOP NOVELTY OPTIMIZATION & PATENTABILITY ASSESSMENT</h3>
        </div>

        <div className="workflow-split-grid">
          {/* Module 16: Closed Loop Box */}
          <div
            className={`closed-loop-card ${activeStep === 16 || activeModuleId === 16 ? "active-step" : ""}`}
            onClick={() => onSelectModule && onSelectModule(16)}
          >
            <div className="closed-loop-header">
              <div className="loop-tag">MODULE 16</div>
              <h3>16. ITERATIVE NOVELTY OPTIMIZATION (CLOSED LOOP)</h3>
              <span className="loop-indicator">Continuous Feedback</span>
            </div>

            <div className="loop-steps-visual">
              <div className="loop-node">
                <span className="node-icon">💡</span>
                <strong>Original Idea</strong>
              </div>
              <span className="loop-arrow">→</span>

              <div className="loop-node">
                <span className="node-icon">🔍</span>
                <strong>Analyze Novelty</strong>
              </div>
              <span className="loop-arrow">→</span>

              <div className="loop-node">
                <span className="node-icon">✏️</span>
                <strong>Modify Features</strong>
              </div>
              <span className="loop-arrow">→</span>

              <div className="loop-node">
                <span className="node-icon">🔄</span>
                <strong>Recheck Art</strong>
              </div>
              <span className="loop-arrow">→</span>

              <div className="loop-node">
                <span className="node-icon">📈</span>
                <strong>Novelty Improves</strong>
              </div>
              <span className="loop-arrow">→</span>

              <div className="decision-diamond">
                <div className="diamond-inner">
                  <span>Is Novelty Satisfactory?</span>
                </div>
              </div>
            </div>

            <div className="loop-branches">
              <div className="branch-no">
                <span>🔴 NO: Loop back to Modify & Improve</span>
              </div>
              <div className="branch-yes">
                <span>🟢 YES: Proceed to Patentability Assessment →</span>
              </div>
            </div>
          </div>

          {/* Module 17: Patentability Score */}
          <div
            className={`patentability-score-card ${activeStep === 17 || activeModuleId === 17 ? "active-step" : ""}`}
            onClick={() => onSelectModule && onSelectModule(17)}
          >
            <div className="score-card-header">
              <span className="score-tag">MODULE 17</span>
              <h3>17. PATENTABILITY ASSESSMENT</h3>
            </div>

            <div className="score-main-display">
              <div className="score-radial">
                <strong>85</strong>
                <small>/ 100</small>
              </div>
              <div className="score-assessment-label">
                <span className="rating-badge high">High Confidence</span>
                <p>Patentability Threshold Exceeded</p>
              </div>
            </div>

            <div className="criteria-checklist">
              <div className="criterion pass">✓ Novelty Assessment (35 U.S.C. 102)</div>
              <div className="criterion pass">✓ Inventive-Step / Non-Obviousness (103)</div>
              <div className="criterion pass">✓ Industrial Applicability (101)</div>
            </div>
          </div>
        </div>

        {/* ROW 5: MODULES 18, 19, 20 */}
        <div className="stage-header">
          <span className="stage-tag stage-tag-teal">PHASE 5</span>
          <h3>LANDSCAPE VISUALIZATION, AI DRAFTING & EXECUTIVE DASHBOARD</h3>
        </div>

        <div className="workflow-row-grid grid-3">
          {renderModuleCard(18, (
            <div className="landscape-mini-preview">
              <div className="timeline-mini">2010 ── 2015 ── 2020 ── 2025</div>
              <div className="clusters-mini">✦ Clusters ✦ Competitors ✦ Heatmap</div>
            </div>
          ))}

          {renderModuleCard(19, (
            <div className="draft-mini-preview">
              <div className="draft-row"><strong>Title:</strong> Auto-Synthesized</div>
              <div className="draft-row"><strong>Abstract:</strong> Generated (142 w)</div>
              <div className="draft-row"><strong>Claims:</strong> 1 Indep, 4 Dep</div>
            </div>
          ))}

          {renderModuleCard(20, (
            <div className="report-mini-preview">
              <div className="pdf-badge">📄 Export PDF Audit</div>
              <span>Full Prior-Art & Landscape Dossier</span>
            </div>
          ))}
        </div>
      </div>

      {/* BOTTOM PROCESS FLOW SUMMARY & KEY BENEFITS */}
      <div className="workflow-bottom-bar">
        <div className="summary-title">COMPLETE PROCESS FLOW SUMMARY</div>
        
        <div className="flow-summary-pills">
          <span className="summary-pill">Input Idea</span>
          <span className="summary-arrow">→</span>
          <span className="summary-pill">Understand</span>
          <span className="summary-arrow">→</span>
          <span className="summary-pill">Extract Features</span>
          <span className="summary-arrow">→</span>
          <span className="summary-pill">Build KG</span>
          <span className="summary-arrow">→</span>
          <span className="summary-pill">Search Patents</span>
          <span className="summary-arrow">→</span>
          <span className="summary-pill">Compare & Analyze</span>
          <span className="summary-arrow">→</span>
          <span className="summary-pill">Detect Gaps</span>
          <span className="summary-arrow">→</span>
          <span className="summary-pill">Score Novelty</span>
          <span className="summary-arrow">→</span>
          <span className="summary-pill highlight-pill">Improve & Iterate</span>
          <span className="summary-arrow">→</span>
          <span className="summary-pill">Assess Patentability</span>
          <span className="summary-arrow">→</span>
          <span className="summary-pill">Generate Report</span>
          <span className="summary-arrow">→</span>
          <span className="summary-pill">Download PDF</span>
        </div>

        <div className="key-benefits-grid">
          <div className="benefit-item">✓ Accurate Prior-art Detection</div>
          <div className="benefit-item">✓ Explainable AI Analysis</div>
          <div className="benefit-item">✓ Innovation Gap Discovery</div>
          <div className="benefit-item">✓ Improve Patent Success Rate</div>
          <div className="benefit-item">✓ Save Time & Cost</div>
          <div className="benefit-item">✓ Data-driven Decision Making</div>
        </div>
      </div>
    </div>
  );
}
