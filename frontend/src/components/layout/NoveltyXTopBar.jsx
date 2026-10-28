import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

export default function NoveltyXTopBar({ 
  searchQuery, 
  setSearchQuery, 
  onSearchSubmit,
  activePage = "New Analysis"
}) {
  const navigate = useNavigate();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [editingProfile, setEditingProfile] = useState(false);
  const dropdownRef = useRef(null);

  // Retrieve or initialize user credentials from authenticated session
  const [userCredentials, setUserCredentials] = useState(() => {
    const rawName = localStorage.getItem("patent_user_name");
    const rawEmail = localStorage.getItem("patent_user_email");
    const validName = rawName && rawName !== "Harshita" ? rawName : (rawName === "Harshita" ? "" : rawName);
    const validEmail = rawEmail && rawEmail !== "harshita@noveltyx.ai" ? rawEmail : (rawEmail === "harshita@noveltyx.ai" ? "" : rawEmail);

    return {
      username: validName || "Innovator",
      email: validEmail || "user@noveltyx.ai",
      role: localStorage.getItem("patent_user_role") || "Patent Analyst",
      organization: localStorage.getItem("patent_user_org") || "Independent Innovator",
      userId: localStorage.getItem("patent_user_id") || "NX-88294",
      plan: "Enterprise AI Pro • Active"
    };
  });

  const [editForm, setEditForm] = useState({ ...userCredentials });

  // Close menus when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowProfileMenu(false);
        setShowNotifications(false);
        setEditingProfile(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSaveCredentials = (e) => {
    e.preventDefault();
    setUserCredentials(editForm);
    localStorage.setItem("patent_user_name", editForm.username);
    localStorage.setItem("patent_user_email", editForm.email);
    localStorage.setItem("patent_user_role", editForm.role);
    localStorage.setItem("patent_user_org", editForm.organization);
    setEditingProfile(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("patent_logged_in");
    localStorage.removeItem("patent_user_token");
    localStorage.removeItem("patent_user_name");
    localStorage.removeItem("patent_user_email");
    localStorage.removeItem("patent_user_role");
    localStorage.removeItem("patent_user_org");
    localStorage.removeItem("patent_user_id");
    navigate("/login");
  };

  const notifications = [
    { id: 1, title: "Multi-Doc Prior Art Search Complete", time: "10 mins ago", unread: true },
    { id: 2, title: "Novelty report generated for Smart Traffic System", time: "1 hour ago", unread: true },
    { id: 3, title: "35 U.S.C. 103 Obviousness Check Passed", time: "Yesterday", unread: false }
  ];

  const firstLetter = (() => {
    const name = (userCredentials.username || "").trim();
    if (!name) return "NX";
    const parts = name.split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  })();

  return (
    <header className="noveltyx-topbar" ref={dropdownRef}>
      {/* Search Input Bar */}
      <div className="noveltyx-search-container">
        <form 
          onSubmit={(e) => {
            e.preventDefault();
            if (onSearchSubmit) onSearchSubmit(searchQuery);
          }}
          className="noveltyx-search-form"
        >
          <span className="search-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </span>
          <input
            type="text"
            className="noveltyx-search-input"
            placeholder="Search patents, keywords, or upload a file..."
            value={searchQuery || ""}
            onChange={(e) => setSearchQuery && setSearchQuery(e.target.value)}
          />
        </form>
      </div>

      {/* Right Actions: Notifications & User Credentials */}
      <div className="noveltyx-topbar-actions">
        {/* Notification Bell */}
        <div className="noveltyx-notif-wrapper">
          <button 
            type="button" 
            className="noveltyx-icon-btn"
            title="Notifications"
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfileMenu(false);
            }}
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
            </svg>
            <span className="noveltyx-notif-dot"></span>
          </button>

          {showNotifications && (
            <div className="noveltyx-dropdown-panel notif-dropdown">
              <div className="dropdown-header">
                <strong>Notifications</strong>
                <span className="badge-pill">3 new</span>
              </div>
              <div className="notif-list">
                {notifications.map((n) => (
                  <div key={n.id} className={`notif-item ${n.unread ? "unread" : ""}`}>
                    <span className="notif-bullet"></span>
                    <div className="notif-content">
                      <p className="notif-title">{n.title}</p>
                      <span className="notif-time">{n.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Credentials Widget - Replaces static "User" with Full Details & Username */}
        <div className="noveltyx-user-credentials-wrapper">
          <button
            type="button"
            className="noveltyx-user-btn"
            onClick={() => {
              setShowProfileMenu(!showProfileMenu);
              setShowNotifications(false);
            }}
            aria-expanded={showProfileMenu}
            title={`Logged in as ${userCredentials.username} (${userCredentials.role})`}
          >
            <div className="noveltyx-avatar-circle">
              {firstLetter}
            </div>
            <div className="noveltyx-user-label-group">
              <span className="noveltyx-username-text">{userCredentials.username}</span>
              <span className="noveltyx-user-role-badge">{userCredentials.role.split(" ")[0]}</span>
            </div>
            <svg className={`noveltyx-chevron ${showProfileMenu ? "rotated" : ""}`} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </button>

          {/* Interactive User Credentials Popover */}
          {showProfileMenu && (
            <div className="noveltyx-dropdown-panel profile-dropdown">
              <div className="credentials-card-header">
                <div className="credentials-avatar-lg">
                  {firstLetter}
                  <span className="status-indicator-online" title="Online & Authenticated"></span>
                </div>
                <div className="credentials-info-header">
                  <h4 className="credentials-name">{userCredentials.username}</h4>
                  <p className="credentials-email">{userCredentials.email}</p>
                  <span className="credentials-role-tag">{userCredentials.role}</span>
                </div>
              </div>

              {!editingProfile ? (
                <div className="credentials-details-list">
                  <div className="cred-row">
                    <span className="cred-key">User ID:</span>
                    <span className="cred-val highlight">{userCredentials.userId}</span>
                  </div>
                  <div className="cred-row">
                    <span className="cred-key">Organization:</span>
                    <span className="cred-val">{userCredentials.organization}</span>
                  </div>
                  <div className="cred-row">
                    <span className="cred-key">License:</span>
                    <span className="cred-val plan-badge">{userCredentials.plan}</span>
                  </div>
                  <div className="cred-row">
                    <span className="cred-key">Session:</span>
                    <span className="cred-val status-active">● Active & Secure</span>
                  </div>

                  <div className="cred-actions-grid">
                    <button 
                      type="button" 
                      className="cred-action-btn edit-btn"
                      onClick={() => {
                        setEditForm({ ...userCredentials });
                        setEditingProfile(true);
                      }}
                    >
                      ✏️ Edit Credentials
                    </button>
                    <button 
                      type="button" 
                      className="cred-action-btn logout-btn"
                      onClick={handleLogout}
                    >
                      🚪 Sign Out
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSaveCredentials} className="credentials-edit-form">
                  <div className="edit-field">
                    <label>Username / Full Name</label>
                    <input 
                      type="text" 
                      value={editForm.username}
                      onChange={(e) => setEditForm({ ...editForm, username: e.target.value })}
                      required
                    />
                  </div>
                  <div className="edit-field">
                    <label>Email Address</label>
                    <input 
                      type="email" 
                      value={editForm.email}
                      onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                      required
                    />
                  </div>
                  <div className="edit-field">
                    <label>Professional Role</label>
                    <input 
                      type="text" 
                      value={editForm.role}
                      onChange={(e) => setEditForm({ ...editForm, role: e.target.value })}
                      required
                    />
                  </div>
                  <div className="edit-field">
                    <label>Organization</label>
                    <input 
                      type="text" 
                      value={editForm.organization}
                      onChange={(e) => setEditForm({ ...editForm, organization: e.target.value })}
                    />
                  </div>
                  <div className="edit-btns-row">
                    <button type="submit" className="save-btn">Save Changes</button>
                    <button type="button" className="cancel-btn" onClick={() => setEditingProfile(false)}>Cancel</button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
