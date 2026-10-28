import React, { useState, useRef, useMemo } from "react";
import NoveltyXSidebar from "../components/layout/NoveltyXSidebar";
import NoveltyXTopBar from "../components/layout/NoveltyXTopBar";

export default function SearchCompare() {
  const [searchQuery, setSearchQuery] = useState("");
  
  // Stored inventions to populate Document A
  const [inventions, setInventions] = useState(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("inventions") || "[]");
      if (stored.length > 0) return stored;
    } catch (_) {}
    return [
      {
        id: "inv-1",
        title: "Solid-State Graphene Electrolyte for Lithium Batteries",
        field: "Electrochemical Energy Storage",
        abstract: "A high-performance solid-state battery employing graphene nano-channel matrix embedded within polymer electrolyte to eliminate dendrites.",
        claims: "1. An apparatus for solid-state batteries comprising graphene nano-platelets configured to suppress dendritic lithium growth."
      },
      {
        id: "inv-2",
        title: "Smart Traffic Management System via Distributed Graph AI",
        field: "Intelligent Transportation & Edge AI",
        abstract: "Edge inference units at signalized traffic intersections analyzing real-time LiDAR and optical streams to optimize corridor phase splits.",
        claims: "1. A distributed computing traffic optimization method executing graph neural networks across localized intersection edge nodes."
      }
    ];
  });

  // Selected Documents
  const [selectedDocA, setSelectedDocA] = useState(inventions[0]?.id || "");
  const [targetSearchQuery, setTargetSearchQuery] = useState("");
  const [docAFile, setDocAFile] = useState(null);
  const [docBFile, setDocBFile] = useState(null);

  const fileInputARef = useRef(null);
  const fileInputBRef = useRef(null);

  // Status & Comparison Results
  const [comparing, setComparing] = useState(false);
  const [comparisonResults, setComparisonResults] = useState(null);
  const [savedComparisonsList, setSavedComparisonsList] = useState([]);
  const [totalComparisonsCount, setTotalComparisonsCount] = useState(0);
  const [searchedPatentsCount, setSearchedPatentsCount] = useState(0);

  // File upload helper
  const handleUploadA = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setDocAFile({ name: file.name, size: file.size });
      setSelectedDocA("custom-uploaded-a");
    }
  };

  const handleUploadB = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setDocBFile({ name: file.name, size: file.size });
    }
  };

  // Run Comparison Simulation
  const handleCompare = () => {
    setComparing(true);
    setSearchedPatentsCount((prev) => prev + 1);

    setTimeout(() => {
      let docAItem = inventions.find((i) => i.id === selectedDocA);
      if (!docAItem) {
        docAItem = {
          title: docAFile ? docAFile.name : "Base Invention (Document A)",
          field: "Primary Field",
          claims: "1. An advanced computational architecture comprising neural nodes configured for autonomous decision validation."
        };
      }

      const results = {
        docA: docAItem,
        docB: {
          title: targetSearchQuery || (docBFile ? docBFile.name : "US Patent 11,842,109 B2 (Cited Prior Art)"),
          field: docAItem.field || "Applied Engineering",
          claims: "1. A computer-implemented system comprising distributed agents providing localized inferencing."
        },
        similarity: Math.floor(Math.random() * 25) + 38, // 38% - 63%
        noveltyPreserved: Math.floor(Math.random() * 20) + 75,
        conflictLevel: "Moderate Overlap - Claim Distinctions Present",
        differentiators: [
          "Document A recites edge-level LiDAR sensor correlation absent in Document B.",
          "Document B utilizes centralized batch learning, whereas Document A relies on localized streaming inference.",
          "Claim 1 of Document A is patentably distinct under 35 U.S.C. 102."
        ]
      };

      setComparisonResults(results);
      setTotalComparisonsCount((prev) => prev + 1);
      setComparing(false);
    }, 1200);
  };

  // Save comparison
  const handleSaveComparison = () => {
    if (!comparisonResults) return;
    setSavedComparisonsList((prev) => [
      ...prev,
      {
        id: `comp-${Date.now()}`,
        docAName: comparisonResults.docA.title,
        docBName: comparisonResults.docB.title,
        similarity: comparisonResults.similarity,
        date: new Date().toLocaleDateString()
      }
    ]);
    alert("Comparison saved successfully to your Saved Comparisons library!");
  };

  return (
    <div className="noveltyx-root">
      {/* Sidebar with Search & Compare Marked Active */}
      <NoveltyXSidebar />

      {/* Main Content Wrap */}
      <div className="noveltyx-main-wrap">
        {/* TopBar with Search & User Credentials */}
        <NoveltyXTopBar 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          activePage="Search & Compare"
        />

        {/* Search & Compare Workspace */}
        <div className="search-compare-container">
          {/* Header matching Reference Photo media_1792308312080.jpg */}
          <div className="compare-header">
            <h1 className="compare-page-title">Search & Compare</h1>
            <p className="compare-page-subtitle">
              Search for prior art and compare patent documents or ideas side-by-side.
            </p>
          </div>

          {/* 3 Top Stat KPI Cards with Corner-Bracket Neon Cursor Hover Glow Animations */}
          <div className="compare-stats-row">
            {/* Card 1: Total Comparisons (Purple Glow) */}
            <div className="compare-stat-card card-purple hover-glow-purple">
              <div className="skpi-corner-bracket top-left"></div>
              <div className="skpi-corner-bracket top-right"></div>
              <div className="skpi-corner-bracket bottom-left"></div>
              <div className="skpi-corner-bracket bottom-right"></div>

              <div className="stat-header-line">
                <span className="stat-label">Total Comparisons</span>
                <div className="pkpi-icon purple">
                  {/* Overlapping Card Squares Icon */}
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                  </svg>
                </div>
              </div>

              <div className="stat-body-line">
                <span className="stat-count-value purple">{totalComparisonsCount}</span>
                <span className="stat-subtext">-- 0%</span>
              </div>
            </div>

            {/* Card 2: Searched Patents (Emerald Green Glow) */}
            <div className="compare-stat-card card-green hover-glow-green">
              <div className="skpi-corner-bracket top-left"></div>
              <div className="skpi-corner-bracket top-right"></div>
              <div className="skpi-corner-bracket bottom-left"></div>
              <div className="skpi-corner-bracket bottom-right"></div>

              <div className="stat-header-line">
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <div className="pkpi-icon green">
                    {/* Search / Magnifying Glass Icon */}
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="11" cy="11" r="8"></circle>
                      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    </svg>
                  </div>
                  <span className="stat-label">Searched Patents</span>
                </div>
                <span style={{ color: "#64748b", fontSize: "14px", fontWeight: "700" }}>--</span>
              </div>

              <div className="stat-body-line">
                <span className="stat-count-value green">{searchedPatentsCount}</span>
                <span className="stat-subtext">-- 0%</span>
              </div>
            </div>

            {/* Card 3: Saved Comparisons (Amber Yellow Glow) */}
            <div className="compare-stat-card card-yellow hover-glow-yellow">
              <div className="skpi-corner-bracket top-left"></div>
              <div className="skpi-corner-bracket top-right"></div>
              <div className="skpi-corner-bracket bottom-left"></div>
              <div className="skpi-corner-bracket bottom-right"></div>

              <div className="stat-header-line">
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <div className="pkpi-icon amber">
                    {/* Bookmark Icon */}
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                    </svg>
                  </div>
                  <span className="stat-label">Saved Comparisons</span>
                </div>
                <div className="rkpi-sub-badge">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                  </svg>
                </div>
              </div>

              <div className="stat-body-line">
                <span className="stat-count-value yellow">{savedComparisonsList.length}</span>
                <span className="stat-subtext">-- 0%</span>
              </div>
            </div>
          </div>

          {/* START A NEW COMPARISON CONTAINER */}
          <div className="start-comparison-container hover-glow-purple">
            <h3 className="comparison-box-title">Start a New Comparison</h3>

            <div className="comparison-duel-grid">
              {/* Document A (Base) */}
              <div className="doc-side-col">
                <label className="doc-side-title">Document A (Base)</label>

                <div className="doc-picker-input-wrap">
                  <select 
                    className="doc-select-input hover-glow-cyan"
                    value={selectedDocA}
                    onChange={(e) => setSelectedDocA(e.target.value)}
                  >
                    <option value="" disabled>Select from My Patents</option>
                    {inventions.map((inv) => (
                      <option key={inv.id} value={inv.id}>
                        {inv.title.length > 45 ? inv.title.slice(0, 45) + "..." : inv.title}
                      </option>
                    ))}
                    {docAFile && <option value="custom-uploaded-a">📁 {docAFile.name} (Uploaded)</option>}
                  </select>
                </div>

                {/* Upload Doc A Dashed Dropzone */}
                <input 
                  type="file" 
                  ref={fileInputARef} 
                  style={{ display: "none" }} 
                  onChange={handleUploadA} 
                />
                <div 
                  className="doc-mini-dropzone cyan-hover hover-glow-cyan"
                  onClick={() => fileInputARef.current && fileInputARef.current.click()}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="12" y1="19" x2="12" y2="5"></line>
                    <polyline points="5 12 12 5 19 12"></polyline>
                  </svg>
                  <span>{docAFile ? `Attached: ${docAFile.name}` : "Drag & drop or Upload document"}</span>
                </div>
              </div>

              {/* VS Circuit Badge */}
              <div className="vs-badge-col">
                <div className="vs-connecting-line"></div>
                <div className="vs-badge-circle" title="Compare Side-by-Side">
                  VS
                </div>
              </div>

              {/* Document B (Target) */}
              <div className="doc-side-col">
                <label className="doc-side-title">Document B (Target)</label>

                <div className="doc-picker-input-wrap">
                  <input
                    type="text"
                    className="doc-search-input-field hover-glow-purple"
                    placeholder="🔍 Search patent database, keywords, or ID"
                    value={targetSearchQuery}
                    onChange={(e) => setTargetSearchQuery(e.target.value)}
                  />
                </div>

                {/* Upload Doc B Dashed Dropzone */}
                <input 
                  type="file" 
                  ref={fileInputBRef} 
                  style={{ display: "none" }} 
                  onChange={handleUploadB} 
                />
                <div 
                  className="doc-mini-dropzone purple-hover hover-glow-purple"
                  onClick={() => fileInputBRef.current && fileInputBRef.current.click()}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="12" y1="19" x2="12" y2="5"></line>
                    <polyline points="5 12 12 5 19 12"></polyline>
                  </svg>
                  <span>{docBFile ? `Attached: ${docBFile.name}` : "Drag & drop or Upload document"}</span>
                </div>
              </div>
            </div>

            {/* Compare & Analyze Button matching screenshot */}
            <div className="compare-action-row">
              <button 
                type="button" 
                className="compare-analyze-btn"
                onClick={handleCompare}
                disabled={comparing}
              >
                {comparing ? (
                  <>
                    <span className="upload-spinner" style={{ width: "16px", height: "16px", border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "#fff", borderRadius: "50%", animation: "spin 0.6s linear infinite" }}></span>
                    Comparing Claims & Scope...
                  </>
                ) : (
                  <>Compare & Analyze</>
                )}
              </button>
            </div>
          </div>

          {/* RECENT COMPARISONS CONTAINER */}
          <div className="recent-comparisons-card hover-glow-cyan">
            <h3 className="recent-comp-title">Recent Comparisons</h3>

            {/* If a comparison result is active */}
            {comparisonResults ? (
              <div className="comparison-results-panel">
                <div className="comparison-score-ribbon hover-glow-purple">
                  <div>
                    <span style={{ fontSize: "11px", color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.05em" }}>Similarity Overlap</span>
                    <div className="comp-score-big">{comparisonResults.similarity}%</div>
                  </div>

                  <div>
                    <span style={{ fontSize: "11px", color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.05em" }}>Novelty Preserved</span>
                    <div style={{ fontSize: "24px", fontWeight: "800", color: "#34d399" }}>{comparisonResults.noveltyPreserved}%</div>
                  </div>

                  <div>
                    <span className="comp-verdict-tag">{comparisonResults.conflictLevel}</span>
                  </div>

                  <button 
                    type="button" 
                    className="new-comparison-pill-btn"
                    onClick={handleSaveComparison}
                  >
                    ★ Save Comparison
                  </button>
                </div>

                {/* Side-by-Side Claim Breakdown */}
                <div className="comparison-side-by-side">
                  <div className="comp-doc-card doc-a hover-glow-cyan">
                    <div className="comp-doc-header">
                      <span style={{ color: "#38bdf8" }}>Document A: {comparisonResults.docA.title}</span>
                      <span style={{ fontSize: "11px", color: "#94a3b8" }}>Base Patent</span>
                    </div>
                    <div className="comp-claims-list">
                      <strong>Target Claims Scope:</strong>
                      <p>{comparisonResults.docA.claims || comparisonResults.docA.abstract}</p>
                    </div>
                  </div>

                  <div className="comp-doc-card doc-b hover-glow-yellow">
                    <div className="comp-doc-header">
                      <span style={{ color: "#facc15" }}>Document B: {comparisonResults.docB.title}</span>
                      <span style={{ fontSize: "11px", color: "#94a3b8" }}>Target Reference</span>
                    </div>
                    <div className="comp-claims-list">
                      <strong>Cited Claim Limitations:</strong>
                      <p>{comparisonResults.docB.claims}</p>
                    </div>
                  </div>
                </div>

                {/* Key Technical Differentiators */}
                <div style={{ background: "rgba(0, 0, 0, 0.3)", borderRadius: "12px", padding: "16px 20px", border: "1px solid rgba(255, 255, 255, 0.08)", marginTop: "16px" }}>
                  <h4 style={{ margin: "0 0 10px", fontSize: "13.5px", color: "#ffffff" }}>Key Claim Differentiators (Overcoming 35 U.S.C. 102/103):</h4>
                  <ul style={{ margin: 0, paddingLeft: "18px", fontSize: "12.5px", color: "#cbd5e1", lineHeight: 1.6 }}>
                    {comparisonResults.differentiators.map((diff, idx) => (
                      <li key={idx}>{diff}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              /* EMPTY STATE MATCHING SCREENSHOT REFERENCE media_1792308312080.jpg */
              <div className="recent-comp-empty-state">
                {/* Overlapping Neon Documents & Connected Magnifying Glass SVG */}
                <div className="neon-compare-graphic">
                  <svg width="170" height="110" viewBox="0 0 170 110" fill="none">
                    <defs>
                      {/* Cyan/Blue Neon Gradient */}
                      <linearGradient id="compDocCyan" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#38bdf8" />
                        <stop offset="100%" stopColor="#06b6d4" />
                      </linearGradient>

                      {/* Pink/Magenta Neon Gradient */}
                      <linearGradient id="compDocPink" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#ec4899" />
                        <stop offset="100%" stopColor="#d946ef" />
                      </linearGradient>

                      {/* Magnifying Glass Gradient */}
                      <linearGradient id="compMagRim" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#38bdf8" />
                        <stop offset="45%" stopColor="#ec4899" />
                        <stop offset="100%" stopColor="#facc15" />
                      </linearGradient>

                      {/* Neon Diffuse Blur */}
                      <filter id="compGlowFilter" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="2.2" result="blur" />
                        <feComposite in="SourceGraphic" in2="blur" operator="over" />
                      </filter>
                    </defs>

                    {/* Magnifying Glass on Left (Examining Documents) */}
                    <g transform="translate(18, 22)">
                      {/* Handle pointing down-left */}
                      <line
                        x1="14"
                        y1="48"
                        x2="2"
                        y2="64"
                        stroke="#facc15"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                      <line
                        x1="14"
                        y1="48"
                        x2="3"
                        y2="63"
                        stroke="#ffffff"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        opacity="0.8"
                      />

                      {/* Lens Circle */}
                      <circle
                        cx="26"
                        cy="36"
                        r="18"
                        fill="rgba(10, 16, 32, 0.4)"
                        stroke="url(#compMagRim)"
                        strokeWidth="3"
                        filter="url(#compGlowFilter)"
                      />

                      {/* Glare Reflection */}
                      <path
                        d="M17 28C19 24 23 22 28 22"
                        stroke="#ffffff"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        opacity="0.85"
                      />
                    </g>

                    {/* Connecting Dashed Laser Scan Beam from Lens to Documents */}
                    <line
                      x1="62"
                      y1="58"
                      x2="90"
                      y2="58"
                      stroke="#ec4899"
                      strokeWidth="2.2"
                      strokeDasharray="4 3"
                      strokeLinecap="round"
                      filter="url(#compGlowFilter)"
                    />

                    {/* Document 1: Left Overlapping Sheet (Purple / Pink) */}
                    <g transform="translate(68, 14)">
                      <rect
                        x="0"
                        y="0"
                        width="44"
                        height="64"
                        rx="6"
                        fill="rgba(11, 19, 43, 0.65)"
                        stroke="url(#compDocPink)"
                        strokeWidth="2"
                        filter="url(#compGlowFilter)"
                      />
                      {/* Horizontal Text Lines */}
                      <line x1="8" y1="14" x2="36" y2="14" stroke="#ec4899" strokeWidth="2.2" strokeLinecap="round" opacity="0.85" />
                      <line x1="8" y1="22" x2="30" y2="22" stroke="#ec4899" strokeWidth="2.2" strokeLinecap="round" opacity="0.75" />
                      <line x1="8" y1="30" x2="36" y2="30" stroke="#ec4899" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />
                      <line x1="8" y1="38" x2="24" y2="38" stroke="#ec4899" strokeWidth="2.2" strokeLinecap="round" opacity="0.5" />
                    </g>

                    {/* Document 2: Right Overlapping Sheet (Cyan / Blue) */}
                    <g transform="translate(98, 14)">
                      <rect
                        x="0"
                        y="0"
                        width="44"
                        height="64"
                        rx="6"
                        fill="rgba(11, 19, 43, 0.75)"
                        stroke="url(#compDocCyan)"
                        strokeWidth="2"
                        filter="url(#compGlowFilter)"
                      />
                      {/* Horizontal Text Lines */}
                      <line x1="8" y1="14" x2="36" y2="14" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" opacity="0.85" />
                      <line x1="8" y1="22" x2="32" y2="22" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" opacity="0.75" />
                      <line x1="8" y1="30" x2="36" y2="30" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />
                      <line x1="8" y1="38" x2="26" y2="38" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" opacity="0.5" />
                    </g>
                  </svg>
                </div>

                {/* Text and Button Side-by-Side matching screenshot */}
                <div className="empty-text-col">
                  <h4 className="empty-state-headline">No comparison history found</h4>
                  <p className="empty-state-subtext">
                    Perform a comparison to analyze differences and similarity metrics.
                  </p>
                  <button 
                    type="button" 
                    className="new-comparison-pill-btn hover-glow-cyan"
                    onClick={() => {
                      const input = document.querySelector(".doc-search-input-field");
                      input && input.focus();
                    }}
                  >
                    <span style={{ fontSize: "16px", fontWeight: "900", lineHeight: 1 }}>+</span>
                    <span>New Comparison</span>
                  </button>
                </div>

                {/* Decorative 4-Point Sparkle Star matching screenshot */}
                <div className="recent-comp-sparkle-star">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 0C12 7 17 12 24 12C17 12 12 17 12 24C12 17 7 12 0 12C7 12 12 7 12 0Z"
                      fill="rgba(255, 255, 255, 0.4)"
                    />
                  </svg>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
