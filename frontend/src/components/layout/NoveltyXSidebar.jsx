import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function NoveltyXSidebar() {
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <aside className="noveltyx-sidebar">
      {/* Brand Header */}
      <div className="noveltyx-brand-header">
        <div className="noveltyx-brain-logo">
          {/* Dual-Tone Neon Glowing Brain Logo matching screenshot */}
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
            <defs>
              <linearGradient id="brainGradPink" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ec4899" />
                <stop offset="100%" stopColor="#d946ef" />
              </linearGradient>
              <linearGradient id="brainGradCyan" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#06b6d4" />
                <stop offset="100%" stopColor="#38bdf8" />
              </linearGradient>
              <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="1.5" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>
            {/* Left Hemisphere (Pink/Purple) */}
            <path
              d="M12 4C9.5 4 7 5.5 6.5 8C5 8.5 4 10.5 4.5 12.5C4 14 5 16 6.5 17C6.5 18.5 8 20 10.5 20C11.5 20 12 19 12 18"
              stroke="url(#brainGradPink)"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#neonGlow)"
            />
            {/* Right Hemisphere (Cyan/Blue) */}
            <path
              d="M12 4C14.5 4 17 5.5 17.5 8C19 8.5 20 10.5 19.5 12.5C20 14 19 16 17.5 17C17.5 18.5 16 20 13.5 20C12.5 20 12 19 12 18"
              stroke="url(#brainGradCyan)"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#neonGlow)"
            />
            {/* Neural Bridges / Synapses */}
            <line x1="8" y1="10" x2="11" y2="11" stroke="#ec4899" strokeWidth="1.2" strokeLinecap="round" />
            <line x1="13" y1="11" x2="16" y2="10" stroke="#38bdf8" strokeWidth="1.2" strokeLinecap="round" />
            <line x1="8.5" y1="14" x2="11" y2="14" stroke="#d946ef" strokeWidth="1.2" strokeLinecap="round" />
            <line x1="13" y1="14" x2="15.5" y2="14" stroke="#06b6d4" strokeWidth="1.2" strokeLinecap="round" />
            <circle cx="12" cy="7" r="1.2" fill="#38bdf8" />
            <circle cx="9" cy="12" r="1.2" fill="#ec4899" />
            <circle cx="15" cy="12" r="1.2" fill="#06b6d4" />
          </svg>
        </div>
        <div className="noveltyx-brand-text">
          <h2 className="noveltyx-title">
            Novelty<span className="noveltyx-highlight-x">X</span>
          </h2>
          <span className="noveltyx-subtitle">AI-Powered Patent Potential and Novelty Checker</span>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="noveltyx-nav">
        <Link 
          to="/dashboard" 
          className={`noveltyx-nav-item ${currentPath === "/dashboard" ? "active" : ""}`}
        >
          <span className="nav-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
              <polyline points="9 22 9 12 15 12 15 22"></polyline>
            </svg>
          </span>
          <span className="nav-label">Dashboard</span>
        </Link>

        <Link 
          to="/new-invention" 
          className={`noveltyx-nav-item ${currentPath === "/new-invention" ? "active" : ""}`}
        >
          <span className="nav-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
              <polyline points="14 2 14 8 20 8"></polyline>
              <line x1="12" y1="18" x2="12" y2="12"></line>
              <line x1="9" y1="15" x2="15" y2="15"></line>
            </svg>
          </span>
          <span className="nav-label">New Analysis</span>
        </Link>

        <Link 
          to="/history" 
          className={`noveltyx-nav-item ${currentPath === "/history" ? "active" : ""}`}
        >
          <span className="nav-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
            </svg>
          </span>
          <span className="nav-label">My Patents</span>
        </Link>

        <Link 
          to="/compare" 
          className={`noveltyx-nav-item ${currentPath === "/compare" ? "active" : ""}`}
        >
          <span className="nav-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 16v1a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v1"></path>
              <path d="M18 8h4a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-4"></path>
              <circle cx="8" cy="12" r="2"></circle>
              <line x1="18" y1="12" x2="22" y2="12"></line>
            </svg>
          </span>
          <span className="nav-label">Search & Compare</span>
        </Link>

        <Link 
          to="/reports" 
          className={`noveltyx-nav-item ${currentPath === "/reports" ? "active" : ""}`}
        >
          <span className="nav-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
              <path d="M7 16l4-4 4 4 5-6"></path>
            </svg>
          </span>
          <span className="nav-label">Reports</span>
        </Link>

        <Link 
          to="/settings" 
          className={`noveltyx-nav-item ${currentPath === "/settings" ? "active" : ""}`}
        >
          <span className="nav-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="3"></circle>
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
            </svg>
          </span>
          <span className="nav-label">Settings</span>
        </Link>
      </nav>

      {/* Sidebar Footer */}
      <div className="noveltyx-sidebar-footer">
        <div className="noveltyx-footer-emblem">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 4C9.5 4 7 5.5 6.5 8C5 8.5 4 10.5 4.5 12.5C4 14 5 16 6.5 17C6.5 18.5 8 20 10.5 20C11.5 20 12 19 12 18"
              stroke="#ec4899"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M12 4C14.5 4 17 5.5 17.5 8C19 8.5 20 10.5 19.5 12.5C20 14 19 16 17.5 17C17.5 18.5 16 20 13.5 20C12.5 20 12 19 12 18"
              stroke="#38bdf8"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <circle cx="12" cy="12" r="2" fill="#a855f7" />
          </svg>
        </div>
        <p className="noveltyx-tagline">
          Smarter Insights.<br />
          Stronger Innovations.
        </p>
      </div>
    </aside>
  );
}
