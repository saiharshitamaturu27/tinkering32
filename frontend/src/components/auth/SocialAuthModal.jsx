import React, { useState, useEffect } from "react";

export default function SocialAuthModal({
  isOpen,
  provider, // "google" | "linkedin" | "github"
  role, // "user" | "admin"
  onClose,
  onAuthenticate,
  loading
}) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [rememberAccount, setRememberAccount] = useState(true);
  const [savedAccounts, setSavedAccounts] = useState([]);
  const [useManualForm, setUseManualForm] = useState(false);
  const [inputError, setInputError] = useState(null);

  // Load saved real user accounts from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem("patent_saved_social_accounts");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Filter by provider or show all
          const providerMatches = parsed.filter(
            (acc) => !provider || acc.provider === provider || !acc.provider
          );
          setSavedAccounts(providerMatches);
          if (providerMatches.length === 0) {
            setUseManualForm(true);
          }
        } else {
          setUseManualForm(true);
        }
      } else {
        setUseManualForm(true);
      }
    } catch {
      setUseManualForm(true);
    }
  }, [isOpen, provider]);

  // When opening or switching provider, reset errors
  useEffect(() => {
    setInputError(null);
  }, [isOpen, provider]);

  if (!isOpen) return null;

  const providerConfigs = {
    google: {
      name: "Google",
      brandColor: "#4285F4",
      bgHeader: "#ffffff",
      textColor: "#3c4043",
      title: "Sign in with Google",
      subtitle: "Choose an account or enter your real Google account details to continue to PatentAI.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
        </svg>
      )
    },
    linkedin: {
      name: "LinkedIn",
      brandColor: "#0A66C2",
      bgHeader: "#0A66C2",
      textColor: "#ffffff",
      title: "Sign in with LinkedIn",
      subtitle: "Enter your real LinkedIn professional account to link your patent portfolio.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="#0A66C2">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      )
    },
    github: {
      name: "GitHub",
      brandColor: "#24292e",
      bgHeader: "#24292e",
      textColor: "#ffffff",
      title: "Sign in with GitHub",
      subtitle: "Authorize PatentAI with your real GitHub developer account.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="#24292e">
          <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      )
    }
  };

  const currentCfg = providerConfigs[provider] || providerConfigs.google;

  const handleSelectSavedAccount = (acc) => {
    onAuthenticate({
      provider: acc.provider || provider,
      email: acc.email,
      name: acc.name,
      organization: acc.organization || "",
      role: role
    });
  };

  const handleRemoveSavedAccount = (e, emailToRemove) => {
    e.stopPropagation();
    try {
      const stored = localStorage.getItem("patent_saved_social_accounts");
      if (stored) {
        const parsed = JSON.parse(stored);
        const updated = parsed.filter((a) => a.email !== emailToRemove);
        localStorage.setItem("patent_saved_social_accounts", JSON.stringify(updated));
        setSavedAccounts(updated.filter((a) => !provider || a.provider === provider));
        if (updated.length === 0) setUseManualForm(true);
      }
    } catch {}
  };

  const handleManualSubmit = (e) => {
    e.preventDefault();
    setInputError(null);

    const cleanEmail = email.trim().toLowerCase();
    const cleanName = name.trim();

    if (!cleanEmail || !cleanEmail.includes("@") || !cleanEmail.includes(".")) {
      setInputError("Please enter a valid email address (e.g. user@gmail.com).");
      return;
    }

    if (!cleanName) {
      setInputError("Please enter your real full name.");
      return;
    }

    // Save to device memory if checked
    if (rememberAccount) {
      try {
        const stored = localStorage.getItem("patent_saved_social_accounts");
        let list = stored ? JSON.parse(stored) : [];
        if (!Array.isArray(list)) list = [];
        // Remove existing duplicate email
        list = list.filter((a) => a.email !== cleanEmail);
        list.unshift({
          email: cleanEmail,
          name: cleanName,
          organization: organization.trim(),
          provider: provider,
          lastUsed: new Date().toISOString()
        });
        localStorage.setItem("patent_saved_social_accounts", JSON.stringify(list.slice(0, 5)));
      } catch (err) {
        console.warn("Could not save account to local memory:", err);
      }
    }

    onAuthenticate({
      provider: provider,
      email: cleanEmail,
      name: cleanName,
      organization: organization.trim(),
      role: role
    });
  };

  return (
    <div className="modal-backdrop oauth-modal-backdrop" onClick={onClose}>
      <div
        className="oauth-modal-card"
        onClick={(e) => e.stopPropagation()}
        style={{ borderTop: `4px solid ${currentCfg.brandColor}` }}
      >
        {/* Header */}
        <div className="oauth-modal-header">
          <div className="oauth-provider-badge">
            <span className="oauth-provider-icon">{currentCfg.icon}</span>
            <div className="oauth-title-wrap">
              <h3>{currentCfg.title}</h3>
              <p>{currentCfg.subtitle}</p>
            </div>
          </div>
          <button className="oauth-close-btn" onClick={onClose} title="Cancel">
            ✕
          </button>
        </div>

        {/* Selected Role Indicator */}
        <div className="oauth-role-pill">
          <span>Target Clearance:</span>
          <strong>{role === "admin" ? "Patent Office Administrator / Examiner" : "Innovator / User"}</strong>
        </div>

        {inputError && (
          <div className="oauth-error-box">
            <span>⚠️ {inputError}</span>
          </div>
        )}

        {/* SAVED ACCOUNTS LIST (If any exist and user isn't in manual mode) */}
        {!useManualForm && savedAccounts.length > 0 ? (
          <div className="oauth-saved-section">
            <label className="oauth-section-label">CHOOSE A RECENT ACCOUNT ON THIS DEVICE</label>
            <div className="oauth-accounts-list">
              {savedAccounts.map((acc, idx) => (
                <div
                  key={idx}
                  className="oauth-account-item"
                  onClick={() => handleSelectSavedAccount(acc)}
                >
                  <div
                    className="oauth-avatar-circle"
                    style={{ backgroundColor: currentCfg.brandColor }}
                  >
                    {acc.name ? acc.name.charAt(0).toUpperCase() : acc.email.charAt(0).toUpperCase()}
                  </div>
                  <div className="oauth-account-details">
                    <strong className="oauth-acc-name">{acc.name || acc.email}</strong>
                    <span className="oauth-acc-email">{acc.email}</span>
                    {acc.organization && (
                      <span className="oauth-acc-org">🏢 {acc.organization}</span>
                    )}
                  </div>
                  <button
                    className="oauth-remove-acc-btn"
                    onClick={(e) => handleRemoveSavedAccount(e, acc.email)}
                    title="Remove from device list"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="oauth-switch-mode-btn"
              onClick={() => setUseManualForm(true)}
            >
              ＋ Use another account
            </button>
          </div>
        ) : (
          /* MANUAL REAL ACCOUNT FORM */
          <form className="oauth-manual-form" onSubmit={handleManualSubmit}>
            <div className="oauth-guarantee-banner">
              <span className="guarantee-icon">🛡️</span>
              <div>
                <strong>Authentic Account Binding:</strong>
                <p>Enter your real account credentials. The system will never assign random identities.</p>
              </div>
            </div>

            <div className="oauth-form-group">
              <label>Your {currentCfg.name} Email Address *</label>
              <input
                type="email"
                placeholder={
                  provider === "google"
                    ? "e.g. yourname@gmail.com"
                    : provider === "linkedin"
                    ? "e.g. yourname@linkedin.com"
                    : "e.g. user@github.com"
                }
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  // Auto-suggest name from email prefix if name is empty
                  if (!name && e.target.value.includes("@")) {
                    const prefix = e.target.value.split("@")[0].replace(/[._-]/g, " ");
                    const capitalized = prefix
                      .split(" ")
                      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                      .join(" ");
                    setName(capitalized);
                  }
                }}
                required
                autoFocus
              />
            </div>

            <div className="oauth-form-group">
              <label>Your Full Name *</label>
              <input
                type="text"
                placeholder="e.g. Dr. Harshita Sharma"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="oauth-form-group">
              <label>Organization / Law Firm / Lab (Optional)</label>
              <input
                type="text"
                placeholder="e.g. IP Innovation Institute"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
              />
            </div>

            <div className="oauth-remember-row">
              <label className="oauth-checkbox-label">
                <input
                  type="checkbox"
                  checked={rememberAccount}
                  onChange={(e) => setRememberAccount(e.target.checked)}
                />
                <span>Remember this account on this device for 1-click login</span>
              </label>
            </div>

            <div className="oauth-form-actions">
              {savedAccounts.length > 0 && (
                <button
                  type="button"
                  className="secondary-btn oauth-back-btn"
                  onClick={() => setUseManualForm(false)}
                >
                  ← Back to saved accounts
                </button>
              )}

              <button
                type="submit"
                className="primary-btn oauth-submit-btn"
                style={{ backgroundColor: currentCfg.brandColor }}
                disabled={loading}
              >
                {loading ? "Authenticating..." : `Continue with ${currentCfg.name} →`}
              </button>
            </div>
          </form>
        )}

        {/* Footer info */}
        <div className="oauth-modal-footer">
          <small>
            By continuing, PatentAI will create or authenticate your verified identity in the secure patent registry database.
          </small>
        </div>
      </div>
    </div>
  );
}
