import React, { useState } from "react";

export default function KnowledgeGraph({ invention }) {
  const [selectedNode, setSelectedNode] = useState(null);
  const [filterType, setFilterType] = useState("all");

  const nodes = [
    { id: "n1", label: "Electrolyte Matrix", type: "component", color: "#ec4899", x: 260, y: 150, description: "Solid-state polymer substrate facilitating stable Li+ transport without flammable solvents." },
    { id: "n2", label: "Graphene Channels", type: "component", color: "#ec4899", x: 120, y: 80, description: "Self-aligning 2D carbon channels oriented along ionic conduction trajectories." },
    { id: "n3", label: "Lithium Anode", type: "component", color: "#ec4899", x: 100, y: 220, description: "High-capacity lithium metal electrode with nanoscale interfacial coating." },
    { id: "n4", label: "Ionic Transference", type: "function", color: "#facc15", x: 400, y: 90, description: "Conduction mechanism ensuring transference number tLi+ > 0.85 at ambient temperature." },
    { id: "n5", label: "Dendrite Suppression", type: "function", color: "#facc15", x: 240, y: 270, description: "Mechanical suppression of needle-like lithium projections up to 10 mA/cm²." },
    { id: "n6", label: "Thermal Stability", type: "function", color: "#facc15", x: 420, y: 230, description: "Endothermic heat dissipation keeping localized hotspots below 120°C." },
    { id: "n7", label: "Magnetic Alignment", type: "relationship", color: "#f97316", x: 180, y: 30, description: "Processing technique applying 0.8T field during polymerization." }
  ];

  const edges = [
    { from: "n2", to: "n1", label: "embeds within", relation: "structural" },
    { from: "n3", to: "n1", label: "interfaces with", relation: "electrical" },
    { from: "n1", to: "n4", label: "enables", relation: "functional" },
    { from: "n2", to: "n4", label: "accelerates", relation: "functional" },
    { from: "n1", to: "n5", label: "provides", relation: "functional" },
    { from: "n1", to: "n6", label: "maintains", relation: "functional" },
    { from: "n7", to: "n2", label: "orients", relation: "process" }
  ];

  const visibleNodes = nodes.filter((n) => filterType === "all" || n.type === filterType);
  const visibleNodeIds = new Set(visibleNodes.map((n) => n.id));
  const visibleEdges = edges.filter((e) => visibleNodeIds.has(e.from) && visibleNodeIds.has(e.to));

  const getNode = (id) => nodes.find((n) => n.id === id);

  return (
    <div className="knowledge-graph-card">
      <div className="kg-header">
        <div>
          <span className="stage-tag stage-tag-purple">MODULE 4</span>
          <h3>INVENTION KNOWLEDGE GRAPH VISUALIZER</h3>
          <p>Semantic ontological mapping of component nodes, function nodes, and directional relationships.</p>
        </div>

        <div className="kg-filter-pills">
          <button
            className={`kg-pill ${filterType === "all" ? "active" : ""}`}
            onClick={() => setFilterType("all")}
          >
            All Nodes ({nodes.length})
          </button>
          <button
            className={`kg-pill component-pill ${filterType === "component" ? "active" : ""}`}
            onClick={() => setFilterType("component")}
          >
            ● Components (3)
          </button>
          <button
            className={`kg-pill function-pill ${filterType === "function" ? "active" : ""}`}
            onClick={() => setFilterType("function")}
          >
            ● Functions (3)
          </button>
        </div>
      </div>

      <div className="kg-layout-body">
        {/* Interactive SVG Canvas */}
        <div className="kg-canvas-wrapper">
          <svg className="kg-svg" viewBox="0 0 540 330">
            <defs>
              <marker
                id="arrowhead"
                markerWidth="8"
                markerHeight="6"
                refX="14"
                refY="3"
                orient="auto"
              >
                <polygon points="0 0, 8 3, 0 6" fill="#64748b" />
              </marker>
            </defs>

            {/* Edge Lines */}
            {visibleEdges.map((edge, idx) => {
              const src = getNode(edge.from);
              const tgt = getNode(edge.to);
              if (!src || !tgt) return null;

              const midX = (src.x + tgt.x) / 2;
              const midY = (src.y + tgt.y) / 2;

              return (
                <g key={idx} className="edge-group">
                  <line
                    x1={src.x}
                    y1={src.y}
                    x2={tgt.x}
                    y2={tgt.y}
                    stroke="#475569"
                    strokeWidth="1.8"
                    strokeDasharray={edge.relation === "process" ? "4,4" : "none"}
                    markerEnd="url(#arrowhead)"
                  />
                  <text
                    x={midX}
                    y={midY - 4}
                    fill="#94a3b8"
                    fontSize="9"
                    textAnchor="middle"
                    className="edge-label"
                  >
                    {edge.label}
                  </text>
                </g>
              );
            })}

            {/* Nodes */}
            {visibleNodes.map((node) => {
              const isSelected = selectedNode?.id === node.id;
              return (
                <g
                  key={node.id}
                  className={`node-group ${isSelected ? "selected" : ""}`}
                  transform={`translate(${node.x}, ${node.y})`}
                  onClick={() => setSelectedNode(node)}
                  style={{ cursor: "pointer" }}
                >
                  <circle
                    r={isSelected ? "22" : "18"}
                    fill={node.color}
                    fillOpacity={isSelected ? "0.9" : "0.35"}
                    stroke={node.color}
                    strokeWidth={isSelected ? "3" : "2"}
                    className="node-circle"
                  />
                  <text
                    y="32"
                    textAnchor="middle"
                    fill="#f8fafc"
                    fontSize="11"
                    fontWeight="600"
                    className="node-text"
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="kg-legend">
            <span><span className="legend-dot" style={{ backgroundColor: "#ec4899" }}></span> Component Nodes</span>
            <span><span className="legend-dot" style={{ backgroundColor: "#facc15" }}></span> Function Nodes</span>
            <span><span className="legend-dot" style={{ backgroundColor: "#f97316" }}></span> Process Edges</span>
          </div>
        </div>

        {/* Selected Node Details Drawer */}
        <div className="kg-details-sidebar">
          <h4>Selected Node Inspector</h4>
          {selectedNode ? (
            <div className="node-detail-content">
              <div className="detail-tag" style={{ backgroundColor: `${selectedNode.color}22`, color: selectedNode.color }}>
                {selectedNode.type.toUpperCase()} NODE
              </div>
              <h3>{selectedNode.label}</h3>
              <p>{selectedNode.description}</p>
              
              <div className="node-meta-box">
                <div className="meta-row">
                  <span>Degree Centrality:</span>
                  <strong>0.78</strong>
                </div>
                <div className="meta-row">
                  <span>Claim Limiting Role:</span>
                  <strong>Primary Claim Element</strong>
                </div>
              </div>
            </div>
          ) : (
            <div className="no-selection-placeholder">
              <span>👆</span>
              <p>Click any node on the graph canvas to inspect its semantic properties, claim linkage, and dependencies.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
