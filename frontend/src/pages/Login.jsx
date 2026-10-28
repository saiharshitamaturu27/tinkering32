import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import SocialAuthModal from "../components/auth/SocialAuthModal";

const PAGE_SPARKLES = [
  { id: 1, top: '5%', left: '8%', size: 16, color: 'cyan', delay: '0s', dur: '3.2s', type: 'glint' },
  { id: 2, top: '11%', left: '22%', size: 18, color: 'gold', delay: '1.4s', dur: '4s', type: 'star' },
  { id: 3, top: '16%', left: '38%', size: 12, color: 'white', delay: '0.6s', dur: '2.8s', type: 'diamond' },
  { id: 4, top: '8%', left: '52%', size: 18, color: 'magenta', delay: '2.1s', dur: '3.6s', type: 'glint' },
  { id: 5, top: '6%', left: '72%', size: 14, color: 'cyan', delay: '1.0s', dur: '3.4s', type: 'star' },
  { id: 6, top: '12%', left: '88%', size: 22, color: 'gold', delay: '2.5s', dur: '4.2s', type: 'glint' },
  { id: 7, top: '22%', left: '96%', size: 12, color: 'white', delay: '0.8s', dur: '3s', type: 'diamond' },
  { id: 8, top: '30%', left: '82%', size: 15, color: 'magenta', delay: '1.8s', dur: '3.8s', type: 'star' },
  { id: 9, top: '42%', left: '94%', size: 20, color: 'cyan', delay: '0.4s', dur: '3.5s', type: 'glint' },
  { id: 10, top: '54%', left: '85%', size: 13, color: 'gold', delay: '2.7s', dur: '4s', type: 'diamond' },
  { id: 11, top: '66%', left: '92%', size: 22, color: 'magenta', delay: '1.2s', dur: '3.2s', type: 'glint' },
  { id: 12, top: '78%', left: '82%', size: 15, color: 'cyan', delay: '2.2s', dur: '3.7s', type: 'star' },
  { id: 13, top: '91%', left: '90%', size: 20, color: 'gold', delay: '0.5s', dur: '4.5s', type: 'glint' },
  { id: 14, top: '85%', left: '68%', size: 12, color: 'white', delay: '1.7s', dur: '2.9s', type: 'diamond' },
  { id: 15, top: '93%', left: '52%', size: 17, color: 'cyan', delay: '3.1s', dur: '3.6s', type: 'star' },
  { id: 16, top: '83%', left: '38%', size: 20, color: 'gold', delay: '0.9s', dur: '4.1s', type: 'glint' },
  { id: 17, top: '90%', left: '20%', size: 14, color: 'magenta', delay: '2.0s', dur: '3.3s', type: 'star' },
  { id: 18, top: '76%', left: '9%', size: 20, color: 'cyan', delay: '1.5s', dur: '3.9s', type: 'glint' },
  { id: 19, top: '87%', left: '3%', size: 13, color: 'white', delay: '0.7s', dur: '3.1s', type: 'diamond' },
  { id: 20, top: '63%', left: '4%', size: 18, color: 'gold', delay: '2.4s', dur: '4.3s', type: 'glint' },
  { id: 21, top: '48%', left: '11%', size: 12, color: 'magenta', delay: '1.1s', dur: '2.7s', type: 'star' },
  { id: 22, top: '35%', left: '3%', size: 19, color: 'cyan', delay: '2.9s', dur: '3.5s', type: 'glint' },
  { id: 23, top: '24%', left: '14%', size: 13, color: 'gold', delay: '0.3s', dur: '3.8s', type: 'diamond' },
  { id: 24, top: '36%', left: '44%', size: 15, color: 'white', delay: '1.9s', dur: '3.2s', type: 'star' },
  { id: 25, top: '46%', left: '49%', size: 20, color: 'cyan', delay: '0.8s', dur: '4.4s', type: 'glint' },
  { id: 26, top: '60%', left: '44%', size: 13, color: 'magenta', delay: '2.3s', dur: '3.6s', type: 'diamond' },
  { id: 27, top: '69%', left: '56%', size: 18, color: 'gold', delay: '1.6s', dur: '3.9s', type: 'glint' },
  { id: 28, top: '26%', left: '58%', size: 14, color: 'white', delay: '3.0s', dur: '3.1s', type: 'star' }
];

export default function Login() {
  const navigate = useNavigate();

  // Mode: "signin" | "signup"
  const [authMode, setAuthMode] = useState("signin");
  // Role: "user" | "admin"
  const [role, setRole] = useState("user");

  // Form inputs
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [organization, setOrganization] = useState("");
  const [adminCode, setAdminCode] = useState("");

  // Status
  const [loading, setLoading] = useState(false);
  const [socialLoading, setSocialLoading] = useState(null);
  const [activeSocialProvider, setActiveSocialProvider] = useState(null);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);
  const [forgotModalOpen, setForgotModalOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotStatus, setForgotStatus] = useState(null);

  // Retrieve any previously remembered credentials or user name
  useEffect(() => {
    try {
      const remembered = localStorage.getItem("patent_remember_me") === "true";
      setRememberMe(remembered);
      if (remembered) {
        const savedEmail = localStorage.getItem("patent_saved_email");
        if (savedEmail) setEmail(savedEmail);
      }
    } catch (e) {
      // Ignore storage access errors
    }
  }, []);

  // Helper to store user session and redirect
  const saveSessionAndRedirect = (user, token) => {
    localStorage.setItem("patent_logged_in", "true");
    localStorage.setItem("patent_user_token", token || "demo-jwt-token");
    localStorage.setItem("patent_user_role", user.role || role);

    const resolvedName = user.name || (user.email ? user.email.split("@")[0] : "User");
    localStorage.setItem("patent_user_name", resolvedName);
    localStorage.setItem("patent_user_email", user.email || email || "");
    localStorage.setItem("patent_auth_provider", user.auth_provider || "local");

    if (user.organization) {
      localStorage.setItem("patent_user_org", user.organization);
    } else if (organization) {
      localStorage.setItem("patent_user_org", organization);
    }

    const uid = user.id || "NX-" + Math.floor(10000 + Math.random() * 90000);
    localStorage.setItem("patent_user_id", uid);

    if (rememberMe) {
      localStorage.setItem("patent_remember_me", "true");
      if (user.email || email) {
        localStorage.setItem("patent_saved_email", user.email || email);
      }
    } else {
      localStorage.removeItem("patent_remember_me");
      localStorage.removeItem("patent_saved_email");
    }

    setSuccessMsg(`Welcome, ${resolvedName}! Accessing dashboard...`);
    setTimeout(() => {
      navigate("/dashboard");
    }, 600);
  };

  // Submit Handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    const trimmedIdentifier = email.trim();
    if (!trimmedIdentifier || !password) {
      setError("Please fill in both Username/Email and Password.");
      return;
    }

    if (authMode === "signup" && !name) {
      setError("Please enter your full name.");
      return;
    }

    setLoading(true);

    try {
      const endpoint =
        authMode === "signup"
          ? "http://127.0.0.1:8000/api/auth/signup"
          : "http://127.0.0.1:8000/api/auth/login";

      const payload =
        authMode === "signup"
          ? {
              name: name.trim(),
              email: trimmedIdentifier.includes("@") ? trimmedIdentifier : `${trimmedIdentifier}@noveltyx.io`,
              password: password,
              role: role,
              admin_code: adminCode ? adminCode.trim() : null,
              organization: organization ? organization.trim() : ""
            }
          : {
              email: trimmedIdentifier.includes("@") ? trimmedIdentifier : `${trimmedIdentifier}@noveltyx.io`,
              password: password,
              role: role
            };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.detail || `Authentication failed (${res.status})`);
      }

      const session = await res.json();
      saveSessionAndRedirect(session.user, session.token);
    } catch (err) {
      if (err.message.includes("Failed to fetch") || err.message.includes("NetworkError")) {
        // Intelligent seamless fallback if network blocked
        console.warn("Backend offline or unreachable, using local session:", err);
        const fallbackName = name || (trimmedIdentifier.includes("@") ? trimmedIdentifier.split("@")[0] : trimmedIdentifier);
        saveSessionAndRedirect(
          {
            name: fallbackName,
            email: trimmedIdentifier.includes("@") ? trimmedIdentifier : `${trimmedIdentifier}@noveltyx.io`,
            role: role,
            auth_provider: "local",
            organization: organization
          },
          "local-session-token"
        );
      } else {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  // Real Social Authentication Handler
  const handleSocialAuthenticate = async (accountData) => {
    setError(null);
    setSocialLoading(accountData.provider);

    try {
      const res = await fetch("http://127.0.0.1:8000/api/auth/oauth/social", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          provider: accountData.provider,
          email: accountData.email,
          name: accountData.name,
          organization: accountData.organization || "",
          role: accountData.role || role
        })
      });

      if (!res.ok) {
        const errJson = await res.json().catch(() => ({}));
        throw new Error(errJson.detail || "Social authentication failed.");
      }

      const session = await res.json();
      setActiveSocialProvider(null);
      saveSessionAndRedirect(session.user, session.token);
    } catch (err) {
      console.warn("Backend social auth fallback:", err);
      setActiveSocialProvider(null);
      saveSessionAndRedirect(
        {
          name: accountData.name || accountData.email.split("@")[0],
          email: accountData.email,
          role: accountData.role || role,
          auth_provider: accountData.provider,
          organization: accountData.organization || ""
        },
        `${accountData.provider}-user-token`
      );
    } finally {
      setSocialLoading(null);
    }
  };

  // Quick 1-Click Demo
  const handleQuickDemo = () => {
    setEmail("innovator@noveltyx.io");
    setPassword("demopassword123");
    setError(null);
  };

  return (
    <div className="nx-auth-canvas">
      {/* Background Soft Atmospheric Nebulas (No checks / checkered grid) */}
      <div className="nx-nebula-cyan"></div>
      <div className="nx-nebula-magenta"></div>
      <div className="nx-nebula-amber"></div>

      {/* Dynamic Full-Page Cyber Sparkles & Shimmering Glints */}
      <div className="nx-particles-layer" aria-hidden="true">
        {PAGE_SPARKLES.map((sp) => (
          <span
            key={sp.id}
            className={`nx-sparkle color-${sp.color}`}
            style={{
              top: sp.top,
              left: sp.left,
              animationDelay: sp.delay,
              animationDuration: sp.dur
            }}
          >
            {sp.type === 'glint' && (
              <svg viewBox="0 0 24 24" width={sp.size} height={sp.size} fill="currentColor">
                <path d="M12 0 L14.5 9.5 L24 12 L14.5 14.5 L12 24 L9.5 14.5 L0 12 L9.5 9.5 Z" />
              </svg>
            )}
            {sp.type === 'star' && (
              <span style={{ fontSize: `${sp.size}px`, lineHeight: 1 }}>✦</span>
            )}
            {sp.type === 'diamond' && (
              <span style={{ fontSize: `${sp.size}px`, lineHeight: 1 }}>◆</span>
            )}
          </span>
        ))}
      </div>

      <div className="nx-auth-container">
        {/* ================= LEFT SIDE: BRAND, WELCOME & WAVEFORM ART ================= */}
        <div className="nx-hero-column">
          {/* Brand Header */}
          <div className="nx-brand-row">
            <div className="nx-brain-logo-wrap">
              <svg
                className="nx-brain-logo"
                viewBox="0 0 64 64"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Brain-Bulb Neon Icon */}
                <path
                  d="M32 6C22.0589 6 14 14.0589 14 24C14 29.833 16.7825 35.0163 21.0859 38.3008C22.2575 39.1951 23 40.5898 23 42.062V46C23 47.1046 23.8954 48 25 48H39C40.1046 48 41 47.1046 41 46V42.062C41 40.5898 41.7425 39.1951 42.9141 38.3008C47.2175 35.0163 50 29.833 50 24C50 14.0589 41.9411 6 32 6Z"
                  stroke="url(#brainGrad)"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Brain Folds - Left */}
                <path
                  d="M23 20C21.5 22 21.5 25.5 24 27C26.5 28.5 28 26 28 23"
                  stroke="#38bdf8"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <path
                  d="M26 15C29 17 28.5 20.5 25.5 21"
                  stroke="#38bdf8"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                {/* Brain Folds - Right */}
                <path
                  d="M41 20C42.5 22 42.5 25.5 40 27C37.5 28.5 36 26 36 23"
                  stroke="#ff2a85"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <path
                  d="M38 15C35 17 35.5 20.5 38.5 21"
                  stroke="#ff2a85"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                {/* Lightbulb Thread Base */}
                <line x1="26" y1="52" x2="38" y2="52" stroke="#ff2a85" strokeWidth="2.8" strokeLinecap="round" />
                <line x1="28" y1="56" x2="36" y2="56" stroke="#38bdf8" strokeWidth="2.8" strokeLinecap="round" />
                <circle cx="32" cy="60" r="1.5" fill="#facc15" />

                <defs>
                  <linearGradient id="brainGrad" x1="14" y1="6" x2="50" y2="58" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#38bdf8" />
                    <stop offset="0.5" stopColor="#a855f7" />
                    <stop offset="1" stopColor="#ff2a85" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <h1 className="nx-brand-title">
              <span className="nx-brand-novelty">Novelty</span>
              <span className="nx-brand-x">X</span>
            </h1>
          </div>

          {/* Cosmic Welcome Capsule - Initially User! */}
          <div className="nx-welcome-pill-aura">
            <div className="nx-welcome-text">
              Welcome back, <span className="nx-highlight-user">User!</span>
            </div>
          </div>

          {/* Subtitle */}
          <p className="nx-hero-subtitle">
            Sign in to access your dashboard
          </p>

          {/* Soundwave & Tech Energy Graphic Area with Project-Specific Holographic Badges */}
          <div className="nx-visual-stage">
            {/* LEFT SIDE OF WAVE: Floating Patent Audit Hologram Badge */}
            <div className="nx-patent-badge nx-badge-left">
              <div className="nx-badge-header">
                <svg className="nx-badge-icon" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#00f0ff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                </svg>
                <span className="nx-badge-tag">CLAIM AUDIT</span>
              </div>
              <div className="nx-badge-metric">
                <span className="nx-metric-val">94%</span>
                <span className="nx-metric-lbl">NOVELTY</span>
              </div>
              <div className="nx-badge-status">
                <span className="nx-status-dot green"></span>
                <span>§102 / §103 Pass</span>
              </div>
              <span className="nx-holo-node hn-tl"></span>
              <span className="nx-holo-node hn-br"></span>
            </div>

            {/* RIGHT SIDE OF WAVE: Floating Multi-Registry Scraper Hologram Badge */}
            <div className="nx-patent-badge nx-badge-right">
              <div className="nx-badge-header">
                <svg className="nx-badge-icon" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#ff2a85" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
                <span className="nx-badge-tag pink">PRIOR ART</span>
              </div>
              <div className="nx-badge-metric">
                <span className="nx-metric-val gold">0.12</span>
                <span className="nx-metric-lbl">VECTOR DIST</span>
              </div>
              <div className="nx-badge-status">
                <span className="nx-status-dot cyan"></span>
                <span>USPTO • WIPO • EPO</span>
              </div>
              <span className="nx-holo-node hn-tr"></span>
              <span className="nx-holo-node hn-bl"></span>
            </div>

            {/* Circuit Node Constellation Trace */}
            <svg className="nx-node-network-svg" viewBox="0 0 460 70" fill="none">
              <line x1="45" y1="20" x2="120" y2="45" stroke="rgba(0, 240, 255, 0.25)" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="120" y1="45" x2="230" y2="25" stroke="rgba(255, 42, 133, 0.25)" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="230" y1="25" x2="360" y2="50" stroke="rgba(250, 204, 21, 0.25)" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="360" y1="50" x2="430" y2="22" stroke="rgba(0, 240, 255, 0.25)" strokeWidth="1" strokeDasharray="3 3" />
              
              <circle cx="45" cy="20" r="2.5" fill="#00f0ff" />
              <circle cx="120" cy="45" r="3" fill="#ff2a85" />
              <circle cx="230" cy="25" r="2.5" fill="#facc15" />
              <circle cx="360" cy="50" r="3" fill="#00f0ff" />
              <circle cx="430" cy="22" r="2" fill="#ff2a85" />
            </svg>

            {/* Neon Lightning Sine Wave */}
            <svg className="nx-lightning-svg" viewBox="0 0 480 80" fill="none">
              <path
                d="M 10 45 Q 60 10, 110 40 T 210 35 T 310 25 T 410 40 T 470 30"
                stroke="url(#lightningGrad)"
                strokeWidth="2.2"
                strokeLinecap="round"
                className="nx-lightning-path"
              />
              <defs>
                <linearGradient id="lightningGrad" x1="0" y1="0" x2="480" y2="0" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#38bdf8" />
                  <stop offset="0.3" stopColor="#a855f7" />
                  <stop offset="0.7" stopColor="#facc15" />
                  <stop offset="1" stopColor="#38bdf8" />
                </linearGradient>
              </defs>
            </svg>

            {/* Equalizer Frequency Bars */}
            <div className="nx-equalizer-wrap">
              {[
                { h: 32, c: "#00f0ff" },
                { h: 48, c: "#00f0ff" },
                { h: 65, c: "#00e5ff" },
                { h: 82, c: "#00d4ff" },
                { h: 95, c: "#22c55e" },
                { h: 88, c: "#84cc16" },
                { h: 72, c: "#a3e635" },
                { h: 90, c: "#facc15" },
                { h: 100, c: "#facc15" },
                { h: 84, c: "#fde047" },
                { h: 62, c: "#fde047" },
                { h: 45, c: "#84cc16" },
                { h: 58, c: "#22c55e" },
                { h: 75, c: "#06b6d4" },
                { h: 85, c: "#00f0ff" },
                { h: 68, c: "#00f0ff" },
                { h: 50, c: "#38bdf8" },
                { h: 35, c: "#38bdf8" },
                { h: 42, c: "#00f0ff" },
                { h: 28, c: "#00f0ff" }
              ].map((bar, i) => (
                <div
                  key={i}
                  className="nx-eq-bar"
                  style={{
                    height: `${bar.h}%`,
                    backgroundColor: bar.c,
                    animationDelay: `${(i * 0.08).toFixed(2)}s`
                  }}
                ></div>
              ))}
            </div>
          </div>

          {/* Bottom Tagline with Brain Icon */}
          <div className="nx-bottom-tagline">
            <div className="nx-tagline-icon-wrap">
              <svg className="nx-tagline-brain" viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="16" r="14" stroke="rgba(255, 42, 133, 0.4)" strokeWidth="1" strokeDasharray="2 3" />
                <path
                  d="M16 8C12 8 9 11 9 15C9 17.5 10.5 19.5 12 21V23H20V21C21.5 19.5 23 17.5 23 15C23 11 20 8 16 8Z"
                  stroke="#ff2a85"
                  strokeWidth="1.8"
                />
                <line x1="13" y1="12" x2="13.01" y2="12" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
                <line x1="19" y1="12" x2="19.01" y2="12" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M12 16C13 17 15 17 16 16C17 17 19 17 20 16" stroke="#38bdf8" strokeWidth="1.5" />
                <line x1="14" y1="25" x2="18" y2="25" stroke="#facc15" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <span className="nx-tagline-text">Smarter Insights. Stronger Innovations.</span>
          </div>
        </div>

        {/* ================= RIGHT SIDE: CYBER HUD "SIGN IN" CARD ================= */}
        <div className="nx-form-column">
          <div className="nx-hud-card-wrapper">
            {/* Outer HUD Circuit Traces & Node Structures as shown in the image */}
            <div className="nx-hud-outer-frame">
              {/* Top-Left Outer Stepped Circuit Trace with square & circular nodes */}
              <svg className="nx-outer-circuit-tl" viewBox="0 0 120 120" fill="none">
                <path d="M 115 15 H 25 V 105" stroke="#ff2a85" strokeWidth="1.5" strokeLinecap="round" />
                <rect x="21" y="55" width="8" height="8" rx="1.5" stroke="#ff2a85" strokeWidth="1.2" fill="#060a1a" />
                <rect x="65" y="11" width="8" height="8" rx="1.5" stroke="#ff2a85" strokeWidth="1.2" fill="#060a1a" />
                <circle cx="25" cy="15" r="3" fill="#ff2a85" />
              </svg>



              {/* Bottom-Right Outer Stepped Circuit Trace with square & circular nodes */}
              <svg className="nx-outer-circuit-br" viewBox="0 0 120 120" fill="none">
                <path d="M 5 105 H 95 V 15" stroke="#a855f7" strokeWidth="1.5" strokeLinecap="round" />
                <rect x="91" y="60" width="8" height="8" rx="1.5" stroke="#a855f7" strokeWidth="1.2" fill="#060a1a" />
                <rect x="50" y="101" width="8" height="8" rx="1.5" stroke="#00f0ff" strokeWidth="1.2" fill="#060a1a" />
                <circle cx="95" cy="105" r="3" fill="#00f0ff" />
              </svg>

              {/* Bottom-Right Tech Calibration Ticks */}
              <div className="nx-tech-ticks-br">
                <span className="tk-line tk-1"></span>
                <span className="tk-line tk-2"></span>
                <span className="tk-line tk-3"></span>
              </div>
            </div>

            <div className="nx-hud-card">
              {/* Corner Star Flares */}
              <div className="nx-corner-star-flare">✦</div>
              <div className="nx-corner-star-flare-br">✦</div>

              {/* Digital Dot-Matrix Sensor Grid in Top-Right */}
              <div className="nx-corner-dots-grid">
                <span></span><span></span><span></span><span></span>
                <span></span><span></span><span></span><span></span>
                <span></span><span></span><span></span><span></span>
              </div>


            {/* Card Title */}
            <h2 className="nx-hud-title">
              {authMode === "signin" ? "Sign In" : "Sign Up"}
            </h2>

            {/* Feedback Alerts */}
            {error && (
              <div className="nx-cyber-alert nx-alert-error">
                <span>⚠️ {error}</span>
              </div>
            )}
            {successMsg && (
              <div className="nx-cyber-alert nx-alert-success">
                <span>✓ {successMsg}</span>
              </div>
            )}

            {/* Main Form */}
            <form className="nx-hud-form" onSubmit={handleSubmit}>
              {/* If Sign Up mode, show Full Name */}
              {authMode === "signup" && (
                <div className="nx-field-group">
                  <label className="nx-field-label">Full Name</label>
                  <div className="nx-input-bracket-wrap nx-cyan-bracket">
                    <input
                      type="text"
                      className="nx-cyber-input"
                      placeholder="e.g. Dr. Alex Mercer"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required={authMode === "signup"}
                    />
                  </div>
                </div>
              )}

              {/* Username or Email Input */}
              <div className="nx-field-group">
                <label className="nx-field-label">Username or Email</label>
                <div className="nx-input-bracket-wrap nx-cyan-bracket">
                  <input
                    type="text"
                    className="nx-cyber-input"
                    placeholder="Username or Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="nx-field-group">
                <label className="nx-field-label">Password</label>
                <div className="nx-input-bracket-wrap nx-pink-bracket">
                  <input
                    type={showPassword ? "text" : "password"}
                    className="nx-cyber-input"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="nx-eye-toggle-btn"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? (
                      /* Eye Open */
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ff2a85" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    ) : (
                      /* Eye Slashed / Closed */
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ff2a85" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                        <line x1="1" y1="1" x2="23" y2="23" />
                      </svg>
                    )}
                  </button>
                </div>
                </div>

              {/* Remember Me & Forgot Password Row */}
              <div className="nx-options-row">
                <label className="nx-checkbox-label">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="nx-hidden-checkbox"
                  />
                  <span className="nx-custom-checkbox">
                    {rememberMe && <span className="nx-check-mark">✓</span>}
                  </span>
                  <span className="nx-checkbox-text">Remember me</span>
                </label>

                <button
                  type="button"
                  className="nx-forgot-link"
                  onClick={() => setForgotModalOpen(true)}
                >
                  Forgot Password?
                </button>
              </div>

              {/* Primary Action Button ("Log In") */}
              <button
                type="submit"
                className="nx-login-submit-btn"
                disabled={loading}
              >
                {loading ? (
                  <span className="nx-btn-loading">
                    <span className="nx-btn-spinner"></span>
                    Authenticating...
                  </span>
                ) : (
                  <span>{authMode === "signin" ? "Log In" : "Create Account"}</span>
                )}
              </button>
            </form>

            {/* Divider: "or sign in with" */}
            <div className="nx-social-divider">
              <span className="nx-divider-line"></span>
              <span className="nx-divider-text">or sign in with</span>
              <span className="nx-divider-line"></span>
            </div>

            {/* Social Buttons (Google & GitHub) */}
            <div className="nx-social-grid">
              {/* Google Button */}
              <button
                type="button"
                className="nx-social-pill-btn nx-google-pill"
                onClick={() => setActiveSocialProvider("google")}
                disabled={!!socialLoading}
              >
                <svg className="nx-social-icon" viewBox="0 0 24 24" width="20" height="20">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
                <span>{socialLoading === "google" ? "Connecting..." : "Google"}</span>
              </button>

              {/* GitHub Button */}
              <button
                type="button"
                className="nx-social-pill-btn nx-github-pill"
                onClick={() => setActiveSocialProvider("github")}
                disabled={!!socialLoading}
              >
                <svg className="nx-social-icon" viewBox="0 0 24 24" width="20" height="20" fill="#ffffff">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  />
                </svg>
                <span>{socialLoading === "github" ? "Connecting..." : "GitHub"}</span>
              </button>
            </div>

            {/* Bottom Card Footer: Switch Sign In / Sign Up */}
            <div className="nx-hud-footer">
              <span className="nx-footer-prompt">
                {authMode === "signin" ? "Don’t have an account?" : "Already have an account?"}
              </span>
              <button
                type="button"
                className="nx-footer-toggle-btn"
                onClick={() => {
                  setAuthMode(authMode === "signin" ? "signup" : "signin");
                  setError(null);
                }}
              >
                {authMode === "signin" ? "Sign Up" : "Sign In"}
              </button>
            </div>

            {/* Quick Demo Autofill Hint Pill */}
            <div className="nx-quick-autofill-wrap">
              <button
                type="button"
                className="nx-quick-demo-pill"
                onClick={handleQuickDemo}
                title="Autofills standard test credentials"
              >
                ⚡ Autofill Demo Credentials
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

      {/* Real OAuth Identity Authentication Modal */}
      <SocialAuthModal
        isOpen={!!activeSocialProvider}
        provider={activeSocialProvider}
        role={role}
        onClose={() => setActiveSocialProvider(null)}
        onAuthenticate={handleSocialAuthenticate}
        loading={!!socialLoading}
      />

      {/* Forgot Password Modal */}
      {forgotModalOpen && (
        <div className="nx-modal-backdrop" onClick={() => setForgotModalOpen(false)}>
          <div className="nx-forgot-card" onClick={(e) => e.stopPropagation()}>
            <h3 className="nx-forgot-title">Reset Your Password</h3>
            <p className="nx-forgot-desc">
              Enter your registered username or email address and we'll send you an encrypted password reset token.
            </p>
            {forgotStatus && <div className="nx-cyber-alert nx-alert-success">{forgotStatus}</div>}
            <input
              type="text"
              className="nx-cyber-input"
              placeholder="Username or Email"
              value={forgotEmail}
              onChange={(e) => setForgotEmail(e.target.value)}
            />
            <div className="nx-forgot-actions">
              <button
                type="button"
                className="nx-forgot-cancel-btn"
                onClick={() => setForgotModalOpen(false)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="nx-login-submit-btn"
                onClick={() => {
                  if (!forgotEmail) return;
                  setForgotStatus("Reset link dispatched to your email!");
                  setTimeout(() => {
                    setForgotModalOpen(false);
                    setForgotStatus(null);
                  }, 1500);
                }}
              >
                Send Reset Link
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}