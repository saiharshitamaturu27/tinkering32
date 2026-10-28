import React, { useState, useEffect } from "react";
import NoveltyXSidebar from "../components/layout/NoveltyXSidebar";
import NoveltyXTopBar from "../components/layout/NoveltyXTopBar";

export default function Settings() {
  const [globalSearch, setGlobalSearch] = useState("");

  // Account Settings Form State
  const [username, setUsername] = useState(() => {
    const rawName = localStorage.getItem("patent_user_name");
    return rawName && rawName !== "Harshita" 
      ? rawName 
      : (localStorage.getItem("patent_user_email") ? localStorage.getItem("patent_user_email").split("@")[0] : "Innovator");
  });
  const [email, setEmail] = useState(() => {
    const rawEmail = localStorage.getItem("patent_user_email");
    return rawEmail && rawEmail !== "harshita@noveltyx.ai" ? rawEmail : "user@noveltyx.ai";
  });
  const [password, setPassword] = useState("••••••••••••");
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Subscription Plan State
  const [currentPlan, setCurrentPlan] = useState(() => {
    return localStorage.getItem("patent_user_plan") || "Free Tier";
  });
  const [creditsUsed, setCreditsUsed] = useState(0);
  const maxCredits = currentPlan === "Free Tier" ? 5 : 500;
  const teamMembers = currentPlan === "Free Tier" ? "0 of 1" : "4 of 10";

  // Analysis Preferences State
  const [jurisdictions, setJurisdictions] = useState(() => {
    try {
      const stored = localStorage.getItem("patent_jurisdictions");
      return stored ? JSON.parse(stored) : { global: true, uspto: false, epo: false, wipo: false };
    } catch (_) {
      return { global: true, uspto: false, epo: false, wipo: false };
    }
  });
  const [emailNotifications, setEmailNotifications] = useState(true);

  // API Keys State
  const [apiKeys, setApiKeys] = useState(() => {
    try {
      const stored = localStorage.getItem("patent_api_keys");
      return stored ? JSON.parse(stored) : [];
    } catch (_) {
      return [];
    }
  });
  const [copiedKeyId, setCopiedKeyId] = useState(null);

  // Handle Save Account Changes
  const handleSaveAccount = (e) => {
    e.preventDefault();
    localStorage.setItem("patent_user_name", username);
    localStorage.setItem("patent_user_email", email);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  // Toggle Plan Upgrade
  const handleToggleUpgrade = () => {
    const nextPlan = currentPlan === "Free Tier" ? "Enterprise AI Pro" : "Free Tier";
    setCurrentPlan(nextPlan);
    localStorage.setItem("patent_user_plan", nextPlan);
    alert(`Plan updated to: ${nextPlan}`);
  };

  // Toggle Jurisdiction
  const toggleJurisdiction = (key) => {
    const updated = { ...jurisdictions, [key]: !jurisdictions[key] };
    setJurisdictions(updated);
    localStorage.setItem("patent_jurisdictions", JSON.stringify(updated));
  };

  // Generate New API Key
  const handleGenerateKey = () => {
    const randomHex = Array.from({ length: 32 }, () =>
      Math.floor(Math.random() * 16).toString(16)
    ).join("");
    const newKey = {
      id: `key-${Date.now()}`,
      name: `Production API Key #${apiKeys.length + 1}`,
      key: `nx_live_${randomHex.slice(0, 16)}••••••••`,
      fullKey: `nx_live_${randomHex}`,
      createdAt: new Date().toLocaleDateString()
    };
    const updated = [newKey, ...apiKeys];
    setApiKeys(updated);
    localStorage.setItem("patent_api_keys", JSON.stringify(updated));
  };

  // Revoke Key
  const handleRevokeKey = (id) => {
    const updated = apiKeys.filter((k) => k.id !== id);
    setApiKeys(updated);
    localStorage.setItem("patent_api_keys", JSON.stringify(updated));
  };

  // Copy Key
  const handleCopyKey = (fullKey, id) => {
    navigator.clipboard?.writeText(fullKey);
    setCopiedKeyId(id);
    setTimeout(() => setCopiedKeyId(null), 2000);
  };

  const firstLetter = username?.length >= 2 ? username.slice(0, 2).toUpperCase() : "HS";

  return (
    <div className="noveltyx-root">
      {/* Sidebar with Settings Marked Active */}
      <NoveltyXSidebar />

      {/* Main Content Area */}
      <div className="noveltyx-main-wrap">
        {/* TopBar with glowing search & authenticated credentials */}
        <NoveltyXTopBar 
          searchQuery={globalSearch}
          setSearchQuery={setGlobalSearch}
          activePage="Settings"
        />

        {/* Settings Container */}
        <div className="settings-container">
          {/* Header Row: Title & Subtitle matching Reference Photo media_1792308528108.jpg */}
          <div className="settings-header-row">
            <div className="settings-header-titles">
              <h1 className="settings-title-gradient">Settings</h1>
              <p className="settings-subtitle-muted">
                Manage your account, API keys, analysis preferences, and subscription.
              </p>
            </div>
          </div>

          {/* 2x2 Responsive Settings Cards Grid */}
          <div className="settings-cards-grid">
            {/* =========================================================================
                CARD 1: ACCOUNT SETTINGS (Top-Left / Magenta-Pink Neon Glow)
               ========================================================================= */}
            <div className="setting-card card-account hover-glow-purple">
              <h3 className="setting-card-title">Account Settings</h3>

              <form onSubmit={handleSaveAccount} className="setting-form-body">
                {/* User Profile */}
                <div className="setting-input-group">
                  <label className="setting-label">User Profile</label>
                  <div className="user-profile-input-wrap">
                    <div className="user-avatar-badge-circle">
                      {firstLetter}
                    </div>
                    <input
                      type="text"
                      className="setting-input-field profile-input"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="Enter full name"
                      required
                    />
                  </div>
                </div>

                {/* Email Address with Cyan Glow */}
                <div className="setting-input-group">
                  <label className="setting-label">Email</label>
                  <input
                    type="email"
                    className="setting-input-field email-input hover-glow-cyan"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="user@example.com"
                    required
                  />
                </div>

                {/* Password reset or password */}
                <div className="setting-input-group">
                  <label className="setting-label">Password reset or password</label>
                  <input
                    type="password"
                    className="setting-input-field password-input"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="New password or leave unchanged"
                  />
                </div>

                {/* Save Changes Button */}
                <div className="setting-action-row" style={{ justifyContent: "flex-end", marginTop: "10px" }}>
                  {saveSuccess && (
                    <span style={{ fontSize: "12px", color: "#34d399", fontWeight: "700", marginRight: "12px" }}>
                      ✓ Changes saved!
                    </span>
                  )}
                  <button type="submit" className="btn-save-settings hover-glow-purple">
                    Save Changes
                  </button>
                </div>
              </form>
            </div>

            {/* =========================================================================
                CARD 2: SUBSCRIPTION & USAGE (Top-Right / Emerald Green Neon Glow)
               ========================================================================= */}
            <div className="setting-card card-subscription hover-glow-green">
              <h3 className="setting-card-title">Subscription & Usage</h3>

              <div className="subscription-body">
                <div className="sub-field-block">
                  <span className="sub-label">Current Plan</span>
                  <div className="plan-name-gold">{currentPlan}</div>
                </div>

                {/* Meter 1: Total Credits Used */}
                <div className="sub-meter-block">
                  <div className="meter-label-row">
                    <span className="meter-name">Total Credits Used</span>
                    <span className="meter-val">{creditsUsed} of {maxCredits}</span>
                  </div>
                  <div className="meter-track-bar">
                    <div 
                      className="meter-fill-bar purple" 
                      style={{ width: `${Math.min(100, (creditsUsed / maxCredits) * 100)}%` }}
                    ></div>
                  </div>
                </div>

                {/* Meter 2: Team Members */}
                <div className="sub-meter-block">
                  <div className="meter-label-row">
                    <span className="meter-name">Team Members</span>
                    <span className="meter-val">{teamMembers}</span>
                  </div>
                  <div className="meter-track-bar">
                    <div 
                      className="meter-fill-bar cyan" 
                      style={{ width: currentPlan === "Free Tier" ? "0%" : "40%" }}
                    ></div>
                  </div>
                </div>

                {/* Upgrade to Premium Button */}
                <button 
                  type="button" 
                  className="btn-upgrade-premium hover-glow-cyan"
                  onClick={handleToggleUpgrade}
                >
                  {currentPlan === "Free Tier" ? "Upgrade to Premium" : "Manage Enterprise Plan"}
                </button>
              </div>
            </div>

            {/* =========================================================================
                CARD 3: ANALYSIS PREFERENCES (Bottom-Left / Cyan Neon Glow)
               ========================================================================= */}
            <div className="setting-card card-preferences hover-glow-cyan">
              {/* Circuit lines top-right accent */}
              <div className="pref-circuit-corner">
                <svg width="45" height="20" viewBox="0 0 45 20" fill="none">
                  <path d="M0 10H20L28 2H45" stroke="#06b6d4" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
                  <circle cx="43" cy="2" r="2" fill="#06b6d4" />
                </svg>
              </div>

              <h3 className="setting-card-title">Analysis Preferences</h3>

              <div className="preferences-body">
                {/* Default Search jurisdiction */}
                <div className="pref-section-group">
                  <label className="setting-label">Default Search jurisdiction</label>
                  <div className="jurisdictions-badges-row">
                    {/* Global Badge */}
                    <div 
                      className={`jurisdiction-badge ${jurisdictions.global ? "active" : ""}`}
                      onClick={() => toggleJurisdiction("global")}
                    >
                      <span className="check-box-square">{jurisdictions.global ? "✓" : ""}</span>
                      <span>Global</span>
                    </div>

                    {/* USPTO Badge */}
                    <div 
                      className={`jurisdiction-badge ${jurisdictions.uspto ? "active" : ""}`}
                      onClick={() => toggleJurisdiction("uspto")}
                    >
                      <span className="check-box-square">{jurisdictions.uspto ? "✓" : ""}</span>
                      <span>USPTO</span>
                    </div>

                    {/* EPO Badge */}
                    <div 
                      className={`jurisdiction-badge ${jurisdictions.epo ? "active" : ""}`}
                      onClick={() => toggleJurisdiction("epo")}
                    >
                      <span className="check-box-square">{jurisdictions.epo ? "✓" : ""}</span>
                      <span>EPO</span>
                    </div>

                    {/* WIPO Badge */}
                    <div 
                      className={`jurisdiction-badge ${jurisdictions.wipo ? "active" : ""}`}
                      onClick={() => toggleJurisdiction("wipo")}
                    >
                      <span className="check-box-square">{jurisdictions.wipo ? "✓" : ""}</span>
                      <span>WIPO</span>
                    </div>
                  </div>
                </div>

                {/* Email Notifications */}
                <div className="pref-section-group" style={{ marginTop: "14px" }}>
                  <label className="setting-label">Email Notifications</label>
                  <div className="notification-toggle-row">
                    <span className="notif-desc">Notify me when analysis is complete</span>
                    <div 
                      className={`neon-switch-toggle ${emailNotifications ? "active" : ""}`}
                      onClick={() => setEmailNotifications(!emailNotifications)}
                      title="Toggle email notifications"
                    >
                      <div className="switch-slider-knob"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* =========================================================================
                CARD 4: API & INTEGRATIONS (Bottom-Right / Amber Yellow Neon Glow)
               ========================================================================= */}
            <div className="setting-card card-api hover-glow-yellow">
              <div className="api-card-header">
                <div>
                  <h3 className="setting-card-title" style={{ margin: 0 }}>API & Integrations</h3>
                  <span className="api-sub-count">Active API Keys: {apiKeys.length}</span>
                </div>

                <button 
                  type="button" 
                  className="btn-generate-api hover-glow-cyan"
                  onClick={handleGenerateKey}
                >
                  <span style={{ fontSize: "15px", fontWeight: "900", lineHeight: 1 }}>+</span>
                  <span>Generate New API Key</span>
                </button>
              </div>

              <div className="api-card-body">
                {apiKeys.length === 0 ? (
                  /* Empty state matching reference screenshot */
                  <div className="api-empty-state">
                    <span className="api-empty-text">No API keys created yet.</span>

                    {/* Decorative 4-Point Sparkle Star */}
                    <div className="api-sparkle-star">
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M12 0C12 7 17 12 24 12C17 12 12 17 12 24C12 17 7 12 0 12C7 12 12 7 12 0Z"
                          fill="rgba(255, 255, 255, 0.45)"
                        />
                      </svg>
                    </div>
                  </div>
                ) : (
                  /* Populated API Keys List */
                  <div className="api-keys-list">
                    {apiKeys.map((k) => (
                      <div className="api-key-item" key={k.id}>
                        <div className="key-info-wrap">
                          <strong className="key-name">{k.name}</strong>
                          <code className="key-code">{k.key}</code>
                          <small className="key-meta">Created {k.createdAt}</small>
                        </div>

                        <div className="key-actions">
                          <button
                            type="button"
                            className="btn-key-action copy"
                            onClick={() => handleCopyKey(k.fullKey, k.id)}
                          >
                            {copiedKeyId === k.id ? "✓ Copied" : "Copy"}
                          </button>
                          <button
                            type="button"
                            className="btn-key-action revoke"
                            onClick={() => handleRevokeKey(k.id)}
                          >
                            Revoke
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
      </div>
    </div>
  );
}
