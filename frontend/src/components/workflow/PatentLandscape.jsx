import React, { useState } from "react";

export default function PatentLandscape() {
  const [activeTab, setActiveTab] = useState("competitors");

  const competitors = [
    { name: "CATL", count: 142, share: 34, color: "#3b82f6" },
    { name: "Samsung SDI", count: 98, share: 23, color: "#8b5cf6" },
    { name: "LG Energy Solution", count: 76, share: 18, color: "#ec4899" },
    { name: "Tesla Inc", count: 64, share: 15, color: "#f59e0b" },
    { name: "QuantumScape", count: 42, share: 10, color: "#10b981" }
  ];

  const timelineYears = [
    { year: "2012", patents: 12, milestone: "First graphene dispersion in liquid electrolytes" },
    { year: "2015", patents: 34, milestone: "Initial polymer gel electrolyte patent surge" },
    { year: "2018", patents: 86, milestone: "Solid-state dendrite protection disclosures" },
    { year: "2021", patents: 145, milestone: "Commercial cell prototypes & high-pressure claims" },
    { year: "2024+", patents: 218, milestone: "Present: Anode-free & magnetic orientation whitespace" }
  ];

  const clusters = [
    { name: "Solid Polymer Electrolytes", density: "High Density (Crowded)", size: 85, color: "#ef4444" },
    { name: "Sulfide Glass Solid States", density: "Moderate Density", size: 62, color: "#f59e0b" },
    { name: "Magnetically Aligned 2D Sheets", density: "White Space (Opportunity)", size: 18, color: "#10b981" },
    { name: "Cobalt-Free Cathode Matching", density: "Emerging Cluster", size: 44, color: "#3b82f6" }
  ];

  return (
    <div className="patent-landscape-card">
      <div className="landscape-header">
        <div>
          <span className="stage-tag stage-tag-teal">MODULE 18</span>
          <h3>PATENT LANDSCAPE & COMPETITIVE VISUALIZATION</h3>
          <p>Global macroscopic IP intelligence: evolution timeline, technological clusters, and assignee filing density.</p>
        </div>

        <div className="landscape-tab-pills">
          <button
            className={`tab-pill ${activeTab === "competitors" ? "active" : ""}`}
            onClick={() => setActiveTab("competitors")}
          >
            Assignee Landscape
          </button>
          <button
            className={`tab-pill ${activeTab === "timeline" ? "active" : ""}`}
            onClick={() => setActiveTab("timeline")}
          >
            Evolution Timeline
          </button>
          <button
            className={`tab-pill ${activeTab === "clusters" ? "active" : ""}`}
            onClick={() => setActiveTab("clusters")}
          >
            Technology Clusters
          </button>
        </div>
      </div>

      <div className="landscape-body">
        {activeTab === "competitors" && (
          <div className="competitors-view">
            <h4>Top Global Assignees & Patent Portfolio Density:</h4>
            <div className="competitors-bars">
              {competitors.map((comp, idx) => (
                <div key={idx} className="competitor-row">
                  <div className="comp-meta">
                    <strong>{comp.name}</strong>
                    <span>{comp.count} patents ({comp.share}%)</span>
                  </div>
                  <div className="comp-bar-track">
                    <div
                      className="comp-bar-fill"
                      style={{ width: `${comp.share * 2.5}%`, backgroundColor: comp.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "timeline" && (
          <div className="timeline-view">
            <h4>Filing Velocity & Technical Milestones (2012 – 2025):</h4>
            <div className="timeline-horizontal-strip">
              {timelineYears.map((item, idx) => (
                <div key={idx} className="timeline-node-card">
                  <div className="node-year">{item.year}</div>
                  <div className="node-count">{item.patents} filings/yr</div>
                  <p className="node-milestone">{item.milestone}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "clusters" && (
          <div className="clusters-view">
            <h4>Technology Cluster Density & White Space Analysis:</h4>
            <div className="clusters-grid">
              {clusters.map((cluster, idx) => (
                <div key={idx} className="cluster-card" style={{ borderLeft: `5px solid ${cluster.color}` }}>
                  <div className="cluster-header">
                    <h5>{cluster.name}</h5>
                    <span className="cluster-tag" style={{ color: cluster.color }}>{cluster.density}</span>
                  </div>
                  <div className="cluster-metric">
                    <span>Prior-Art Competition Index:</span>
                    <strong>{cluster.size} / 100</strong>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
