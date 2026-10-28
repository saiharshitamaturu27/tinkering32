import React, { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import NoveltyXSidebar from "../components/layout/NoveltyXSidebar";
import NoveltyXTopBar from "../components/layout/NoveltyXTopBar";

export default function Reports() {
  const navigate = useNavigate();
  const [globalSearch, setGlobalSearch] = useState("");
  const [searchKeyword, setSearchKeyword] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("All");

  // Read saved inventions/reports from localStorage
  const [reportsList, setReportsList] = useState(() => {
    try {
      const explicitReports = JSON.parse(localStorage.getItem("patent_reports") || "[]");
      if (explicitReports.length > 0) return explicitReports;

      // Check if inventions have completed analyses
      const storedInventions = JSON.parse(localStorage.getItem("inventions") || "[]");
      const analyzedInventions = storedInventions.filter(
        (inv) => inv.analysis || inv.noveltyScore !== undefined
      );

      if (analyzedInventions.length > 0) {
        return analyzedInventions.map((inv) => ({
          id: inv.id,
          title: `${inv.title} - Novelty Assessment Report`,
          inventionTitle: inv.title,
          type: "Novelty & Prior Art Report",
          field: inv.field || "Technology",
          noveltyScore: inv.analysis?.novelty || inv.noveltyScore || 85,
          potentialScore: inv.analysis?.potential || 90,
          status: "Generated",
          shared: false,
          createdAt: inv.createdAt || new Date().toISOString()
        }));
      }

      return [];
    } catch (_) {
      return [];
    }
  });

  // Calculate Metrics matching screenshot
  const totalReportsCount = reportsList.length;
  const generatedCount = reportsList.filter((r) => r.status === "Generated" || !r.shared).length;
  const sharedCount = reportsList.filter((r) => r.shared || r.status === "Shared").length;

  // Delete report
  const handleDeleteReport = (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this report?");
    if (!confirmed) return;

    const updated = reportsList.filter((r) => r.id !== id);
    setReportsList(updated);
    localStorage.setItem("patent_reports", JSON.stringify(updated));
  };

  // Toggle Share
  const handleToggleShare = (id) => {
    const updated = reportsList.map((r) => {
      if (r.id === id) {
        const nextShared = !r.shared;
        return { ...r, shared: nextShared, status: nextShared ? "Shared" : "Generated" };
      }
      return r;
    });
    setReportsList(updated);
    localStorage.setItem("patent_reports", JSON.stringify(updated));
  };

  // Filtered reports
  const filteredReports = useMemo(() => {
    return reportsList.filter((item) => {
      // Search matching
      const q = (searchKeyword || globalSearch).toLowerCase().trim();
      if (q) {
        const titleMatch = item.title?.toLowerCase().includes(q);
        const invMatch = item.inventionTitle?.toLowerCase().includes(q);
        const idMatch = String(item.id)?.toLowerCase().includes(q);
        const typeMatch = item.type?.toLowerCase().includes(q);
        if (!titleMatch && !invMatch && !idMatch && !typeMatch) return false;
      }

      // Status filter
      if (statusFilter !== "All") {
        if (statusFilter === "Generated" && (item.shared || item.status === "Shared")) return false;
        if (statusFilter === "Shared" && !item.shared && item.status !== "Shared") return false;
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
  }, [reportsList, searchKeyword, globalSearch, statusFilter, dateFilter]);

  return (
    <div className="noveltyx-root">
      {/* Sidebar with Reports marked Active */}
      <NoveltyXSidebar />

      {/* Main Content Area */}
      <div className="noveltyx-main-wrap">
        {/* TopBar with glowing search bar and dynamic authenticated user credentials */}
        <NoveltyXTopBar 
          searchQuery={globalSearch}
          setSearchQuery={setGlobalSearch}
          activePage="Reports"
        />

        {/* Reports Container */}
        <div className="reports-container">
          {/* Header Row: Title & Subtitle matching Reference Photo */}
          <div className="reports-header-row">
            <div className="reports-header-titles">
              <h1 className="reports-title-gradient">Reports</h1>
              <p className="reports-subtitle-muted">
                View, manage, and share your generated patent analysis and comparison reports.
              </p>
            </div>
          </div>

          {/* 3 Stat KPI Cards with Corner Brackets & Neon Hover Glow */}
          <div className="reports-kpi-row">
            {/* Card 1: Total Reports (Purple Glow) */}
            <div className="report-kpi-card purple hover-glow-purple">
              <div className="rkpi-corner-bracket top-left"></div>
              <div className="rkpi-corner-bracket top-right"></div>
              <div className="rkpi-corner-bracket bottom-left"></div>
              <div className="rkpi-corner-bracket bottom-right"></div>

              <div className="rkpi-header">
                <span className="rkpi-title">Total Reports</span>
                <div className="rkpi-icon purple">
                  {/* Folded Document Icon */}
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                    <polyline points="14 2 14 8 20 8"></polyline>
                    <line x1="16" y1="13" x2="8" y2="13"></line>
                    <line x1="16" y1="17" x2="8" y2="17"></line>
                  </svg>
                </div>
              </div>

              <div className="rkpi-body-row">
                <span className="rkpi-number purple">{totalReportsCount}</span>
                <div style={{ textAlign: "right" }}>
                  <span className="rkpi-subtext">-- 0%</span>
                </div>
              </div>
            </div>

            {/* Card 2: Generated (Emerald Green Glow) */}
            <div className="report-kpi-card green hover-glow-green">
              <div className="rkpi-corner-bracket top-left"></div>
              <div className="rkpi-corner-bracket top-right"></div>
              <div className="rkpi-corner-bracket bottom-left"></div>
              <div className="rkpi-corner-bracket bottom-right"></div>

              <div className="rkpi-header">
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <div className="rkpi-icon green">
                    {/* Certified / Verified Stamp Icon */}
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                    </svg>
                  </div>
                  <span className="rkpi-title">Generated</span>
                </div>
                <span style={{ color: "#64748b", fontSize: "14px", fontWeight: "700" }}>--</span>
              </div>

              <div className="rkpi-body-row">
                <span className="rkpi-number green">{generatedCount}</span>
                <div style={{ textAlign: "right" }}>
                  <span className="rkpi-subtext">-- 0%</span>
                </div>
              </div>
            </div>

            {/* Card 3: Shared (Amber Yellow Glow) */}
            <div className="report-kpi-card amber hover-glow-yellow">
              <div className="rkpi-corner-bracket top-left"></div>
              <div className="rkpi-corner-bracket top-right"></div>
              <div className="rkpi-corner-bracket bottom-left"></div>
              <div className="rkpi-corner-bracket bottom-right"></div>

              <div className="rkpi-header">
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <div className="rkpi-icon amber">
                    {/* Share / Network Nodes Icon */}
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="18" cy="5" r="3"></circle>
                      <circle cx="6" cy="12" r="3"></circle>
                      <circle cx="18" cy="19" r="3"></circle>
                      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
                      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
                    </svg>
                  </div>
                  <span className="rkpi-title">Shared</span>
                </div>
                <div className="rkpi-sub-badge">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                </div>
              </div>

              <div className="rkpi-body-row">
                <span className="rkpi-number amber">{sharedCount}</span>
                <div style={{ textAlign: "right" }}>
                  <span className="rkpi-subtext">-- 0%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Tri-Control Filter Bar: Search, Status Dropdown, Date Dropdown */}
          <div className="reports-filter-bar">
            {/* Search Input Box with Cyan Glow */}
            <div className="reports-search-box">
              <span className="reports-magnifier-prefix">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
              </span>
              <input
                type="text"
                className="reports-search-input"
                placeholder="Search reports by name, keyword, ID..."
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
              />
            </div>

            {/* Status Dropdown with Blue Glow */}
            <select
              className="reports-dropdown-select status-filter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">Status (All)</option>
              <option value="Generated">Generated</option>
              <option value="Shared">Shared</option>
            </select>

            {/* Date Dropdown with Purple Glow */}
            <select
              className="reports-dropdown-select date-filter"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
            >
              <option value="All">Date (All)</option>
              <option value="7days">Last 7 Days</option>
              <option value="30days">Last 30 Days</option>
            </select>
          </div>

          {/* Main Reports Container Card */}
          <div className="reports-main-card hover-glow-cyan">
            {filteredReports.length === 0 ? (
              /* Holographic Empty State matching Reference Screenshot media_1792307853873.jpg */
              <div className="reports-empty-state">
                {/* Holographic Clipboard with Document and Angled Magnifying Glass */}
                <div className="neon-clipboard-graphic-wrap">
                  <svg width="140" height="130" viewBox="0 0 140 130" fill="none">
                    <defs>
                      {/* Gradient for Clipboard Outer Border */}
                      <linearGradient id="boardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#38bdf8" />
                        <stop offset="45%" stopColor="#c084fc" />
                        <stop offset="100%" stopColor="#ec4899" />
                      </linearGradient>

                      {/* Translucent Glass Fill for Board */}
                      <linearGradient id="boardGlass" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="rgba(56, 189, 248, 0.12)" />
                        <stop offset="100%" stopColor="rgba(192, 132, 252, 0.08)" />
                      </linearGradient>

                      {/* Metallic Gold Clamp Gradient */}
                      <linearGradient id="clampGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#fde047" />
                        <stop offset="100%" stopColor="#f97316" />
                      </linearGradient>

                      {/* Magnifying Glass Rim Gradient */}
                      <linearGradient id="magRimGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#38bdf8" />
                        <stop offset="40%" stopColor="#ec4899" />
                        <stop offset="100%" stopColor="#facc15" />
                      </linearGradient>

                      {/* Diffuse Neon Glow */}
                      <filter id="reportHoloGlow" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="2.5" result="blur" />
                        <feComposite in="SourceGraphic" in2="blur" operator="over" />
                      </filter>
                    </defs>

                    {/* Clipboard Base Board */}
                    <rect
                      x="30"
                      y="18"
                      width="76"
                      height="92"
                      rx="10"
                      fill="url(#boardGlass)"
                      stroke="url(#boardGrad)"
                      strokeWidth="2.2"
                      filter="url(#reportHoloGlow)"
                    />

                    {/* Top Metal Clamp / Binder Clip */}
                    <g transform="translate(54, 10)">
                      {/* Clamp loop */}
                      <path
                        d="M6 8C6 4 10 2 14 2C18 2 22 4 22 8"
                        stroke="url(#clampGrad)"
                        strokeWidth="2"
                        fill="none"
                        strokeLinecap="round"
                      />
                      {/* Main clamp plate */}
                      <rect
                        x="0"
                        y="7"
                        width="28"
                        height="9"
                        rx="3"
                        fill="url(#clampGrad)"
                        stroke="#fef08a"
                        strokeWidth="1"
                      />
                    </g>

                    {/* Document Header Block on Paper */}
                    <rect
                      x="40"
                      y="32"
                      width="28"
                      height="18"
                      rx="3"
                      fill="rgba(56, 189, 248, 0.25)"
                      stroke="#38bdf8"
                      strokeWidth="1.2"
                    />

                    {/* Header Lines beside box */}
                    <line x1="74" y1="36" x2="94" y2="36" stroke="#c084fc" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
                    <line x1="74" y1="43" x2="90" y2="43" stroke="#a855f7" strokeWidth="2" strokeLinecap="round" opacity="0.6" />

                    {/* Body Document Lines */}
                    <line x1="40" y1="58" x2="94" y2="58" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" opacity="0.75" />
                    <line x1="40" y1="67" x2="80" y2="67" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" opacity="0.6" />
                    <line x1="40" y1="76" x2="68" y2="76" stroke="#c084fc" strokeWidth="2.2" strokeLinecap="round" opacity="0.5" />
                    <line x1="40" y1="85" x2="60" y2="85" stroke="#ec4899" strokeWidth="2.2" strokeLinecap="round" opacity="0.4" />

                    {/* Holographic Glowing Magnifying Glass (Angled across bottom-right) */}
                    <g transform="translate(68, 55)">
                      {/* Outer Lens Glow */}
                      <circle
                        cx="26"
                        cy="26"
                        r="20"
                        fill="rgba(10, 15, 30, 0.45)"
                        stroke="url(#magRimGrad)"
                        strokeWidth="3.2"
                        filter="url(#reportHoloGlow)"
                      />

                      {/* Glass Lens Highlight Reflection */}
                      <path
                        d="M15 20C17 15 22 13 28 13"
                        stroke="#ffffff"
                        strokeWidth="2"
                        strokeLinecap="round"
                        opacity="0.85"
                      />

                      {/* Golden Angled Handle */}
                      <line
                        x1="41"
                        y1="41"
                        x2="56"
                        y2="56"
                        stroke="#facc15"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                      />
                      <line
                        x1="42"
                        y1="42"
                        x2="55"
                        y2="55"
                        stroke="#ffffff"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        opacity="0.8"
                      />
                    </g>
                  </svg>
                </div>

                {/* Heading */}
                <h3 className="empty-reports-title">No reports found</h3>

                {/* Subtitles */}
                <div className="empty-reports-sub">
                  <p style={{ margin: "0 0 4px" }}>You haven't generated any reports yet.</p>
                  <p style={{ margin: 0 }}>Go to New Analysis or Search & Compare to create a report.</p>
                </div>

                {/* Center CTA Button */}
                <Link to="/new-invention" className="btn-generate-report hover-glow-cyan">
                  <span style={{ fontSize: "16px", fontWeight: "900", lineHeight: 1 }}>+</span>
                  <span>Generate New Report</span>
                </Link>
              </div>
            ) : (
              /* Populated Reports Table when reports exist */
              <div className="reports-data-table">
                {/* Table Header */}
                <div className="r-table-row header">
                  <span>Report Document</span>
                  <span>Category / Field</span>
                  <span>Novelty Score</span>
                  <span>Status</span>
                  <span>Date Generated</span>
                  <span style={{ textAlign: "right" }}>Actions</span>
                </div>

                {/* Rows */}
                {filteredReports.map((report) => (
                  <div className="r-table-row" key={report.id}>
                    {/* Document Info */}
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <div className="r-doc-badge">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                          <polyline points="14 2 14 8 20 8"></polyline>
                        </svg>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                        <span style={{ fontWeight: "700", color: "#f8fafc" }}>{report.title}</span>
                        <span style={{ fontSize: "11px", color: "#64748b" }}>ID: {report.id} • {report.type}</span>
                      </div>
                    </div>

                    {/* Field */}
                    <span style={{ color: "#94a3b8" }}>{report.field}</span>

                    {/* Score */}
                    <div>
                      <span 
                        style={{
                          padding: "3px 10px",
                          borderRadius: "20px",
                          fontSize: "12px",
                          fontWeight: "800",
                          background: report.noveltyScore >= 80 ? "rgba(16, 185, 129, 0.15)" : "rgba(245, 158, 11, 0.15)",
                          border: `1px solid ${report.noveltyScore >= 80 ? "rgba(16, 185, 129, 0.4)" : "rgba(245, 158, 11, 0.4)"}`,
                          color: report.noveltyScore >= 80 ? "#34d399" : "#fbbf24"
                        }}
                      >
                        {report.noveltyScore}%
                      </span>
                    </div>

                    {/* Status */}
                    <div>
                      <span 
                        style={{
                          padding: "3px 8px",
                          borderRadius: "6px",
                          fontSize: "11px",
                          fontWeight: "700",
                          background: report.shared ? "rgba(245, 158, 11, 0.15)" : "rgba(16, 185, 129, 0.15)",
                          border: `1px solid ${report.shared ? "rgba(245, 158, 11, 0.4)" : "rgba(16, 185, 129, 0.4)"}`,
                          color: report.shared ? "#fbbf24" : "#34d399"
                        }}
                      >
                        {report.shared ? "Shared" : "Generated"}
                      </span>
                    </div>

                    {/* Date */}
                    <span style={{ color: "#94a3b8", fontSize: "12px" }}>
                      {report.createdAt ? new Date(report.createdAt).toLocaleDateString() : "Recent"}
                    </span>

                    {/* Actions */}
                    <div className="r-actions-group" style={{ justifyContent: "flex-end" }}>
                      <Link to={`/report/${report.id}`} className="r-action-link" title="Open Interactive Report">
                        View
                      </Link>
                      <button 
                        type="button" 
                        className={`r-share-btn ${report.shared ? "active" : ""}`}
                        onClick={() => handleToggleShare(report.id)}
                        title={report.shared ? "Report is Shared" : "Share Report"}
                      >
                        {report.shared ? "Shared" : "Share"}
                      </button>
                      <button
                        type="button"
                        className="r-delete-btn"
                        onClick={() => handleDeleteReport(report.id)}
                        title="Delete Report"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
