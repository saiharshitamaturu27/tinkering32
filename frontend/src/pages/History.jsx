import React, { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import NoveltyXSidebar from "../components/layout/NoveltyXSidebar";
import NoveltyXTopBar from "../components/layout/NoveltyXTopBar";

export default function History() {
  const navigate = useNavigate();
  const [globalSearch, setGlobalSearch] = useState("");
  const [searchKeyword, setSearchKeyword] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("All");

  // Read saved patents from localStorage
  const [inventions, setInventions] = useState(() => {
    try {
      const stored = localStorage.getItem("inventions");
      return stored ? JSON.parse(stored) : [];
    } catch (_) {
      return [];
    }
  });

  // Calculate KPIs
  const totalCount = inventions.length;
  const analyzedCount = useMemo(() => {
    return inventions.filter(
      (item) => item.analysis || item.status === "Analyzed" || item.noveltyScore !== undefined
    ).length;
  }, [inventions]);
  const draftsCount = totalCount - analyzedCount;

  // Delete invention handler
  const deleteInvention = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this patent record from your history?"
    );
    if (!confirmed) return;

    const updated = inventions.filter((item) => item.id !== id);
    setInventions(updated);
    localStorage.setItem("inventions", JSON.stringify(updated));
  };

  // Filtered patents
  const filteredInventions = useMemo(() => {
    return inventions.filter((item) => {
      // Search query filter (matches both search inputs)
      const q = (searchKeyword || globalSearch).toLowerCase().trim();
      if (q) {
        const titleMatch = item.title?.toLowerCase().includes(q);
        const fieldMatch = item.field?.toLowerCase().includes(q);
        const idMatch = String(item.id)?.toLowerCase().includes(q);
        const abstractMatch = item.abstract?.toLowerCase().includes(q);
        if (!titleMatch && !fieldMatch && !idMatch && !abstractMatch) {
          return false;
        }
      }

      // Status filter
      if (statusFilter !== "All") {
        const isAnalyzed = item.analysis || item.status === "Analyzed" || item.noveltyScore !== undefined;
        if (statusFilter === "Analyzed" && !isAnalyzed) return false;
        if (statusFilter === "Draft" && isAnalyzed) return false;
      }

      // Date filter
      if (dateFilter !== "All" && item.createdAt) {
        const itemDate = new Date(item.createdAt);
        const now = new Date();
        const diffDays = (now - itemDate) / (1000 * 60 * 60 * 24);
        if (dateFilter === "7days" && diffDays > 7) return false;
        if (dateFilter === "30days" && diffDays > 30) return false;
      }

      return true;
    });
  }, [inventions, searchKeyword, globalSearch, statusFilter, dateFilter]);

  return (
    <div className="noveltyx-root">
      {/* Sidebar with My Patents marked active */}
      <NoveltyXSidebar />

      {/* Main Content Area */}
      <div className="noveltyx-main-wrap">
        {/* TopBar with glowing search & authenticated credentials */}
        <NoveltyXTopBar 
          searchQuery={globalSearch}
          setSearchQuery={setGlobalSearch}
          activePage="My Patents"
        />

        {/* My Patents Container */}
        <div className="my-patents-container">
          {/* Header Row: Title & "+ Add New Patent" CTA */}
          <div className="patents-header-row">
            <div className="patents-header-titles">
              <h1 className="patents-title-bold">My Patents</h1>
              <p className="patents-subtitle-muted">
                View, manage, and track all your analyzed patents and saved drafts.
              </p>
            </div>

            <Link to="/new-invention" className="btn-add-patent hover-glow-cyan">
              <span style={{ fontSize: "17px", fontWeight: "900", lineHeight: 1 }}>+</span>
              <span>Add New Patent</span>
            </Link>
          </div>

          {/* 3 Stat KPI Cards with Corner-Bracket Neon Cursor Hover Glow Animations */}
          <div className="patents-kpi-row">
            {/* Card 1: Total Patents (Purple Glow) */}
            <div className="patent-kpi-card purple hover-glow-purple">
              <div className="pkpi-corner-bracket top-left"></div>
              <div className="pkpi-corner-bracket top-right"></div>
              <div className="pkpi-corner-bracket bottom-left"></div>
              <div className="pkpi-corner-bracket bottom-right"></div>
              
              <div className="pkpi-header">
                <span className="pkpi-title">Total Patents</span>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <div className="pkpi-icon purple">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
                    </svg>
                  </div>
                  <span style={{ color: "#64748b", fontSize: "16px", cursor: "pointer", lineHeight: 1 }}>•••</span>
                </div>
              </div>

              <div className="pkpi-body-row">
                <span className="pkpi-number purple">{totalCount}</span>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: "11px", color: "#a855f7", fontWeight: "700" }}>-- 0%</div>
                  <span className="pkpi-subtext">vs last 7 days</span>
                </div>
              </div>
            </div>

            {/* Card 2: Analyzed (Emerald Green Glow) */}
            <div className="patent-kpi-card green hover-glow-green">
              <div className="pkpi-corner-bracket top-left"></div>
              <div className="pkpi-corner-bracket top-right"></div>
              <div className="pkpi-corner-bracket bottom-left"></div>
              <div className="pkpi-corner-bracket bottom-right"></div>

              <div className="pkpi-header">
                <span className="pkpi-title">Analyzed</span>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <div className="pkpi-icon green">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                      <polyline points="9 12 11 14 15 10"></polyline>
                    </svg>
                  </div>
                  <span style={{ color: "#64748b", fontSize: "16px", cursor: "pointer", lineHeight: 1 }}>•••</span>
                </div>
              </div>

              <div className="pkpi-body-row">
                <span className="pkpi-number green">{analyzedCount}</span>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: "11px", color: "#10b981", fontWeight: "700" }}>-- 0%</div>
                  <span className="pkpi-subtext">vs last 7 days</span>
                </div>
              </div>
            </div>

            {/* Card 3: Drafts (Amber Yellow Glow) */}
            <div className="patent-kpi-card amber hover-glow-yellow">
              <div className="pkpi-corner-bracket top-left"></div>
              <div className="pkpi-corner-bracket top-right"></div>
              <div className="pkpi-corner-bracket bottom-left"></div>
              <div className="pkpi-corner-bracket bottom-right"></div>

              <div className="pkpi-header">
                <span className="pkpi-title">Drafts</span>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <div className="pkpi-icon amber">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                      <polyline points="14 2 14 8 20 8"></polyline>
                      <line x1="16" y1="13" x2="8" y2="13"></line>
                      <line x1="16" y1="17" x2="8" y2="17"></line>
                      <polyline points="10 9 9 9 8 9"></polyline>
                    </svg>
                  </div>
                  <span style={{ color: "#64748b", fontSize: "16px", cursor: "pointer", lineHeight: 1 }}>•••</span>
                </div>
              </div>

              <div className="pkpi-body-row">
                <span className="pkpi-number amber">{draftsCount}</span>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: "11px", color: "#facc15", fontWeight: "700" }}>-- 0%</div>
                  <span className="pkpi-subtext">vs last 7 days</span>
                </div>
              </div>
            </div>
          </div>

          {/* Tri-Control Filter Bar: Search, Status Select, Date Select */}
          <div className="patents-filter-bar">
            {/* Search Input Box with Cyan Glow */}
            <div className="patents-search-box">
              <span className="search-magnifier-prefix">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
              </span>
              <input
                type="text"
                className="patents-search-input"
                placeholder="Search patents by title, ID, or keywords..."
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
              />
            </div>

            {/* Status Dropdown Filter */}
            <select
              className="patents-dropdown-select status-filter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">Status (All)</option>
              <option value="Analyzed">Analyzed Only</option>
              <option value="Draft">Drafts Only</option>
            </select>

            {/* Date Dropdown Filter */}
            <select
              className="patents-dropdown-select date-filter"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
            >
              <option value="All">Date (All)</option>
              <option value="7days">Last 7 Days</option>
              <option value="30days">Last 30 Days</option>
            </select>
          </div>

          {/* Main Container Card: Empty State OR Data Table */}
          <div className="patents-main-card hover-glow-cyan">
            {filteredInventions.length === 0 ? (
              /* Neon Line-Art Empty State matching Reference Screenshot */
              <div className="patents-empty-state">
                {/* Glowing Holographic Folder + Magnifier Graphic */}
                <div className="neon-folder-graphic-wrap">
                  <svg width="130" height="110" viewBox="0 0 130 110" fill="none">
                    <defs>
                      {/* Gradient for Folder Body */}
                      <linearGradient id="folderGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.8" />
                        <stop offset="40%" stopColor="#a855f7" stopOpacity="0.75" />
                        <stop offset="100%" stopColor="#ec4899" stopOpacity="0.85" />
                      </linearGradient>

                      {/* Gradient for Folder Surface Glass */}
                      <linearGradient id="folderGlass" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="rgba(56, 189, 248, 0.12)" />
                        <stop offset="100%" stopColor="rgba(236, 72, 153, 0.08)" />
                      </linearGradient>

                      {/* Gradient for Plus Badge */}
                      <linearGradient id="plusBadgeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#60a5fa" />
                        <stop offset="100%" stopColor="#c084fc" />
                      </linearGradient>

                      {/* Gradient for Magnifying Glass Rim */}
                      <linearGradient id="lensGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#38bdf8" />
                        <stop offset="50%" stopColor="#ec4899" />
                        <stop offset="100%" stopColor="#facc15" />
                      </linearGradient>

                      {/* Neon Diffuse Filter */}
                      <filter id="hologramGlow" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="2.5" result="blur" />
                        <feComposite in="SourceGraphic" in2="blur" operator="over" />
                      </filter>
                    </defs>

                    {/* Back Tab of Folder */}
                    <path
                      d="M20 28C20 23.58 23.58 20 28 20H48L57 29H92C96.42 29 100 32.58 100 37V48H20V28Z"
                      fill="rgba(56, 189, 248, 0.06)"
                      stroke="url(#folderGradient)"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {/* Front Folder Pocket */}
                    <rect
                      x="18"
                      y="38"
                      width="86"
                      height="54"
                      rx="8"
                      fill="url(#folderGlass)"
                      stroke="url(#folderGradient)"
                      strokeWidth="2.4"
                      filter="url(#hologramGlow)"
                    />

                    {/* Internal Document Line Details */}
                    <line x1="28" y1="48" x2="68" y2="48" stroke="#38bdf8" strokeWidth="1.8" strokeLinecap="round" opacity="0.6" />
                    <line x1="28" y1="56" x2="52" y2="56" stroke="#c084fc" strokeWidth="1.8" strokeLinecap="round" opacity="0.5" />

                    {/* Plus Badge Circle on Folder Top Right */}
                    <g transform="translate(94, 26)">
                      <circle cx="10" cy="10" r="10" fill="url(#plusBadgeGrad)" stroke="#ffffff" strokeWidth="1.5" />
                      <line x1="10" y1="6" x2="10" y2="14" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
                      <line x1="6" y1="10" x2="14" y2="10" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
                    </g>

                    {/* Holographic Glowing Magnifying Glass (Angled) */}
                    <g transform="translate(56, 42)">
                      {/* Lens Circle with Multi-tone Neon Stroke */}
                      <circle
                        cx="22"
                        cy="22"
                        r="18"
                        fill="rgba(15, 23, 42, 0.4)"
                        stroke="url(#lensGrad)"
                        strokeWidth="3.2"
                        filter="url(#hologramGlow)"
                      />
                      {/* Glass Glare Reflection Line */}
                      <path
                        d="M12 16C14 12 18 10 24 10"
                        stroke="#ffffff"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        opacity="0.8"
                      />
                      {/* Handle with Warm Gold Tone */}
                      <line
                        x1="35"
                        y1="35"
                        x2="49"
                        y2="49"
                        stroke="#facc15"
                        strokeWidth="4.2"
                        strokeLinecap="round"
                      />
                      <line
                        x1="36"
                        y1="36"
                        x2="48"
                        y2="48"
                        stroke="#ffffff"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        opacity="0.8"
                      />
                    </g>
                  </svg>
                </div>

                {/* Headings */}
                <h3 className="empty-patents-title">No patents found</h3>
                <div className="empty-patents-sub">
                  <p style={{ margin: "0 0 4px" }}>You haven't added or analyzed any patents yet.</p>
                  <p style={{ margin: 0 }}>Get started by analyzing a new patent or adding a draft.</p>
                </div>

                {/* Center "+ Add New Patent" Button */}
                <Link to="/new-invention" className="btn-add-patent hover-glow-cyan" style={{ marginTop: "4px" }}>
                  <span style={{ fontSize: "16px", fontWeight: "900", lineHeight: 1 }}>+</span>
                  <span>Add New Patent</span>
                </Link>
              </div>
            ) : (
              /* Populated Data Table when patents exist */
              <div className="patents-data-table">
                {/* Table Header */}
                <div className="p-table-row header">
                  <span>Patent / Invention Title</span>
                  <span>Domain / Field</span>
                  <span>Novelty Score</span>
                  <span>Status</span>
                  <span>Created Date</span>
                  <span style={{ textAlign: "right" }}>Actions</span>
                </div>

                {/* Rows */}
                {filteredInventions.map((item) => {
                  const novelty = item.analysis?.novelty || item.noveltyScore || 0;
                  const isAnalyzed = item.analysis || item.status === "Analyzed" || item.noveltyScore !== undefined;

                  return (
                    <div className="p-table-row" key={item.id}>
                      {/* Title */}
                      <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                        <span style={{ fontWeight: "700", color: "#f8fafc" }}>{item.title}</span>
                        <span style={{ fontSize: "11px", color: "#64748b" }}>ID: {item.id}</span>
                      </div>

                      {/* Field */}
                      <span style={{ color: "#94a3b8" }}>{item.field || "General Technology"}</span>

                      {/* Novelty Score */}
                      <div>
                        {isAnalyzed ? (
                          <span 
                            style={{
                              padding: "3px 10px",
                              borderRadius: "20px",
                              fontSize: "12px",
                              fontWeight: "800",
                              background: novelty >= 80 ? "rgba(16, 185, 129, 0.15)" : "rgba(245, 158, 11, 0.15)",
                              border: `1px solid ${novelty >= 80 ? "rgba(16, 185, 129, 0.4)" : "rgba(245, 158, 11, 0.4)"}`,
                              color: novelty >= 80 ? "#34d399" : "#fbbf24"
                            }}
                          >
                            {novelty}%
                          </span>
                        ) : (
                          <span style={{ color: "#64748b", fontSize: "12px" }}>--</span>
                        )}
                      </div>

                      {/* Status */}
                      <div>
                        {isAnalyzed ? (
                          <span 
                            style={{
                              padding: "3px 8px",
                              borderRadius: "6px",
                              fontSize: "11px",
                              fontWeight: "700",
                              background: "rgba(56, 189, 248, 0.15)",
                              border: "1px solid rgba(56, 189, 248, 0.35)",
                              color: "#38bdf8"
                            }}
                          >
                            Analyzed
                          </span>
                        ) : (
                          <span 
                            style={{
                              padding: "3px 8px",
                              borderRadius: "6px",
                              fontSize: "11px",
                              fontWeight: "700",
                              background: "rgba(245, 158, 11, 0.15)",
                              border: "1px solid rgba(245, 158, 11, 0.35)",
                              color: "#fbbf24"
                            }}
                          >
                            Draft
                          </span>
                        )}
                      </div>

                      {/* Date */}
                      <span style={{ color: "#94a3b8", fontSize: "12px" }}>
                        {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : "Recent"}
                      </span>

                      {/* Actions */}
                      <div className="p-actions-group" style={{ justifyContent: "flex-end" }}>
                        <Link to={`/analysis/${item.id}`} className="p-action-link">
                          View
                        </Link>
                        <button
                          type="button"
                          className="p-delete-btn"
                          onClick={() => deleteInvention(item.id)}
                          title="Delete patent record"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}