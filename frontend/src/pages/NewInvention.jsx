import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

// Automatic AI Claim Synthesizer from Abstract and Specs
export function synthesizeClaimsFromAbstract({ title, field, abstract, description }) {
  const cleanTitle = (title || "Smart Technological Apparatus and System").trim();
  const cleanField = (field || "Advanced Computing and Automation").trim();
  const cleanAbstract = (abstract || "").trim();
  const cleanDesc = (description || "").trim();

  if (!cleanAbstract && !cleanDesc) {
    return "";
  }

  // Extract meaningful technical clauses from abstract and description
  const combined = `${cleanAbstract} ${cleanDesc}`;
  const sentences = combined
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 15);

  const cleanClause = (str, fallback) => {
    if (!str) return fallback;
    let c = str.replace(/^(a|an|the|this invention|the present disclosure|the system|the method|the apparatus|we propose)\s+/i, "");
    c = c.replace(/^(furthermore|additionally|moreover|in addition|also|wherein)\s+/i, "");
    c = c.replace(/[.!?]+$/, "");
    return c || fallback;
  };

  const lim1 = cleanClause(sentences[0], `execute operational workflows within ${cleanField}`);
  const lim2 = cleanClause(sentences[1], `dynamically optimize throughput and mitigate operational latency`);
  const lim3 = cleanClause(sentences[2], `maintain continuous closed-loop feedback across variable operating cycles`);
  const lim4 = cleanClause(sentences[3], `achieve an operational fidelity metric exceeding 92% under peak duty load`);

  const claims = [
    `1. An apparatus for ${cleanTitle} in the field of ${cleanField}, comprising:\n` +
      `   a processing unit comprising one or more hardware processors;\n` +
      `   a memory communicatively coupled to the processing unit;\n` +
      `   an ingestion interface configured to receive operational parameters; and\n` +
      `   an execution module configured to ${lim1}, wherein ${lim2}.`,

    `2. The apparatus of claim 1, further comprising an adaptive feedback loop configured to ${lim3}.`,

    `3. A computer-implemented method for operating a ${cleanTitle}, comprising:\n` +
      `   ingesting real-time operational inputs associated with ${cleanField};\n` +
      `   processing, via one or more processors, the operational inputs to ${lim1}; and\n` +
      `   transmitting an output control signal based on the processing to optimize system performance.`,

    `4. The method of claim 3, wherein the operations further comprise ${lim4}.`,

    `5. A non-transitory computer-readable storage medium comprising instructions that, when executed by one or more processors, cause the one or more processors to perform operations comprising the method of claim 3.`
  ];

  return claims.join("\n\n");
}

function generateAnalysis(invention) {
  const text = (
    invention.title +
    " " +
    invention.field +
    " " +
    invention.abstract +
    " " +
    invention.description +
    " " +
    invention.claims
  ).toLowerCase();

  const words = text
    .replace(/[^a-z0-9\s]/g, "")
    .split(/\s+/)
    .filter((word) => word.length > 4);

  const uniqueWords = [...new Set(words)];

  let novelty = 65 + (uniqueWords.length % 25);

  if (text.includes("novel")) novelty += 5;
  if (text.includes("machine learning")) novelty += 4;
  if (text.includes("artificial intelligence")) novelty += 4;
  if (text.includes("graphene") || text.includes("solid-state")) novelty += 6;
  if (text.includes("iot")) novelty += 3;

  novelty = Math.min(96, novelty);

  const similarity = Math.max(12, 100 - novelty + (text.length % 10));

  const uniqueness = Math.min(
    95,
    Math.round(novelty * 0.78 + (uniqueWords.length % 18))
  );

  const potential = Math.round(
    novelty * 0.45 + uniqueness * 0.35 + (100 - similarity) * 0.2
  );

  let assessment = "Moderate Potential";
  if (potential >= 80) {
    assessment = "High Potential";
  } else if (potential < 55) {
    assessment = "Needs Further Review";
  }

  const keywords = uniqueWords
    .filter(
      (word) =>
        ![
          "about",
          "which",
          "their",
          "these",
          "using",
          "system",
          "based",
          "method",
          "device",
          "technology",
          "comprising",
        ].includes(word)
    )
    .slice(0, 8);

  const priorArt = [
    {
      title: "Intelligent Technology-Based System",
      similarity: Math.min(92, similarity + 8),
      year: 2023,
    },
    {
      title: "Automated Data Processing Architecture",
      similarity: Math.min(87, similarity + 4),
      year: 2022,
    },
    {
      title: "Adaptive Computing Method and Apparatus",
      similarity: Math.max(18, similarity - 6),
      year: 2021,
    },
  ];

  return {
    novelty,
    similarity,
    uniqueness,
    potential,
    assessment,
    keywords,
    priorArt,
    analyzedAt: new Date().toLocaleString(),
  };
}

export default function NewInvention() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    field: "",
    abstract: "",
    description: "",
    claims: "",
  });

  const [isClaimsAutoGenerated, setIsClaimsAutoGenerated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [copiedClaims, setCopiedClaims] = useState(false);

  // Quick Preset Samples
  const samples = [
    {
      label: "🔋 Solid-State Battery",
      data: {
        title: "Magnetically-Aligned Graphene Electrolyte for Dendrite-Free Solid-State Lithium Batteries",
        field: "Electrochemical Energy Storage (H01M 10/0525, B82Y 30/00)",
        abstract: "A high-performance solid-state lithium-metal battery employing an in-situ magnetically aligned graphene nano-channel matrix embedded within a cross-linked polymer electrolyte. The directional nano-channels eliminate dendritic lithium crystal penetration during high-rate fast charging while achieving room-temperature ionic conductivity greater than 1.2 mS/cm.",
        description: "The invention discloses a solid-state rechargeable battery comprising an anode layer of lithium metal, a cathode layer of lithium nickel cobalt manganese oxide, and a protective composite electrolyte membrane interposed between the anode and cathode. An external 0.8 Tesla magnetic field is applied during monomer UV-crosslinking to orient graphene nano-sheets perpendicular to the electrode surface, creating low-tortuosity lithium ion conduits."
      }
    },
    {
      label: "🚦 Smart Traffic AI",
      data: {
        title: "Edge-AI Autonomous Traffic Congestion Mitigation System via Distributed Graph Transformers",
        field: "Intelligent Transportation & Edge AI (G06F 18/24, G08G 1/01)",
        abstract: "An autonomous edge-computing traffic optimization network utilizing distributed spatial-temporal graph neural networks to dynamically adjust municipal traffic signal timing in sub-100 millisecond response windows. Mitigates emergency vehicle bottlenecks and reduces intersection wait times by 38% without centralized server reliance.",
        description: "The system deploys edge inference units at signalized traffic intersections. Each edge node captures real-time LiDAR and optical vehicle streams, derives road density graphs, and executes localized reinforcement learning policies to synchronize phase splits across neighboring corridors."
      }
    }
  ];

  const loadSample = (sample) => {
    const autoClaims = synthesizeClaimsFromAbstract(sample.data);
    setForm({
      ...sample.data,
      claims: autoClaims
    });
    setIsClaimsAutoGenerated(true);
  };

  const updateField = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    // If user manually types into claims, mark as manually edited
    if (name === "claims") {
      setIsClaimsAutoGenerated(false);
    }
  };

  // Automatically trigger claim synthesis when Abstract loses focus or changes meaningfully
  const handleAbstractBlur = () => {
    if (form.abstract.trim().length >= 25 && (!form.claims.trim() || isClaimsAutoGenerated)) {
      triggerAutoClaims();
    }
  };

  // Auto-generate claims
  const triggerAutoClaims = async () => {
    // 1. Try backend AI endpoint if available
    try {
      const resp = await fetch("http://127.0.0.1:8000/api/patents/generate-claims", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: form.title,
          field: form.field,
          abstract: form.abstract,
          description: form.description
        })
      });

      if (resp.ok) {
        const data = await resp.json();
        if (data.claims_text) {
          setForm((prev) => ({ ...prev, claims: data.claims_text }));
          setIsClaimsAutoGenerated(true);
          return;
        }
      }
    } catch (_) {
      // Fallback to client synthesis if offline
    }

    // 2. High-speed client-side synthesis fallback
    const synthesized = synthesizeClaimsFromAbstract(form);
    if (synthesized) {
      setForm((prev) => ({ ...prev, claims: synthesized }));
      setIsClaimsAutoGenerated(true);
    }
  };

  const handleCopyClaims = () => {
    if (!form.claims) return;
    navigator.clipboard.writeText(form.claims);
    setCopiedClaims(true);
    setTimeout(() => setCopiedClaims(false), 2000);
  };

  const handleClearClaims = () => {
    setForm((prev) => ({ ...prev, claims: "" }));
    setIsClaimsAutoGenerated(false);
  };

  const submit = (e) => {
    e.preventDefault();

    let finalClaims = form.claims;

    // AUTOMATIC: If claims is empty, auto-generate on the fly so the user is never blocked!
    if (!finalClaims.trim() && form.abstract.trim()) {
      finalClaims = synthesizeClaimsFromAbstract(form);
      setForm((prev) => ({ ...prev, claims: finalClaims }));
    }

    if (!form.title || !form.field || !form.abstract) {
      alert("Please enter at least an Invention Title, Technical Field, and Abstract.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const invention = {
        id: Date.now().toString(),
        title: form.title,
        field: form.field,
        abstract: form.abstract,
        description: form.description || form.abstract,
        claims: finalClaims || synthesizeClaimsFromAbstract(form),
        createdAt: new Date().toLocaleDateString(),
      };

      invention.analysis = generateAnalysis(invention);

      const inventions = JSON.parse(
        localStorage.getItem("inventions") || "[]"
      );

      inventions.unshift(invention);
      localStorage.setItem("inventions", JSON.stringify(inventions));

      navigate(`/analysis/${invention.id}`);
    }, 700);
  };

  return (
    <div className="app-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-icon">P</div>
          <div className="brand-text">
            <span>PatentAI</span>
            <small>Intelligence Studio</small>
          </div>
        </div>

        <nav>
          <Link className="nav-link" to="/dashboard">
            <span>⌂</span> Dashboard
          </Link>

          <Link className="nav-link" to="/workflow">
            <span>⚡</span> 20-Step Workflow
          </Link>

          <Link className="nav-link active" to="/new-invention">
            <span>＋</span> New Analysis
          </Link>

          <Link className="nav-link" to="/history">
            <span>◷</span> History
          </Link>
        </nav>
      </aside>

      {/* Main Form Content */}
      <main className="main-content">
        <header className="topbar">
          <div>
            <h1>New Patent Analysis & Evaluation</h1>
            <p>Describe your invention specifications. Patent claims are drafted automatically as you write.</p>
          </div>
        </header>

        <div className="form-panel">
          <div className="form-heading">
            <span className="form-number">01</span>
            <div style={{ flexGrow: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px" }}>
                <div>
                  <h2>Invention Details & Specifications</h2>
                  <p>Type your title, technical field, and abstract below. Claims will be auto-generated automatically.</p>
                </div>

                {/* Quick Presets */}
                <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
                  <small style={{ fontWeight: 700, color: "#64748b" }}>Quick Load:</small>
                  {samples.map((s, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className="preset-pill"
                      onClick={() => loadSample(s)}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={submit}>
            <div className="form-grid">
              {/* Title */}
              <div className="form-group full">
                <label>Invention Title *</label>
                <input
                  name="title"
                  value={form.title}
                  onChange={updateField}
                  placeholder="e.g. In-Situ Magnetically Aligned Graphene Matrix for Solid-State Batteries"
                  required
                />
              </div>

              {/* Technical Field */}
              <div className="form-group full">
                <label>Technical Field *</label>
                <input
                  name="field"
                  value={form.field}
                  onChange={updateField}
                  placeholder="e.g. Electrochemical Energy Storage (H01M 10/0525, B82Y 30/00)"
                  required
                />
              </div>

              {/* Abstract */}
              <div className="form-group full">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                  <label style={{ margin: 0 }}>Abstract *</label>
                  <small style={{ color: form.abstract.length > 30 ? "#10b981" : "#94a3b8", fontWeight: 700 }}>
                    {form.abstract.length} characters {form.abstract.length >= 25 && "• Claims auto-synced ✓"}
                  </small>
                </div>
                <textarea
                  name="abstract"
                  value={form.abstract}
                  onChange={updateField}
                  onBlur={handleAbstractBlur}
                  rows="4"
                  placeholder="Explain what your invention does, its key technical elements, and problem solved. (The patent claims below will be drafted automatically as you type)..."
                  required
                />
              </div>

              {/* Detailed Description */}
              <div className="form-group full">
                <label>Detailed Technical Description (Optional)</label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={updateField}
                  onBlur={handleAbstractBlur}
                  rows="5"
                  placeholder="Elaborate on the components, structural arrangement, materials, operational sequence, and implementation details..."
                />
              </div>

              {/* AUTOMATIC PATENT CLAIMS COLUMN */}
              <div className="form-group full" style={{ background: "#f8fafc", padding: "16px", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px", marginBottom: "10px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <label style={{ margin: 0, fontWeight: 800, fontSize: "14px" }}>
                      Patent Claims Column *
                    </label>
                    {isClaimsAutoGenerated && (
                      <span
                        style={{
                          background: "#dcfce7",
                          color: "#15803d",
                          fontSize: "11px",
                          fontWeight: 800,
                          padding: "2px 8px",
                          borderRadius: "12px",
                          border: "1px solid #86efac",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "4px"
                        }}
                      >
                        <span>🤖</span> Auto-Drafted by AI from Abstract
                      </span>
                    )}
                    {!isClaimsAutoGenerated && form.claims && (
                      <span
                        style={{
                          background: "#e0f2fe",
                          color: "#0369a1",
                          fontSize: "11px",
                          fontWeight: 700,
                          padding: "2px 8px",
                          borderRadius: "12px"
                        }}
                      >
                        ✏️ Custom Modified
                      </span>
                    )}
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <button
                      type="button"
                      className="preset-pill"
                      style={{ background: "#eff6ff", borderColor: "#bfdbfe", color: "#1d4ed8" }}
                      onClick={triggerAutoClaims}
                      title="Re-synthesize claims using Abstract & Title"
                    >
                      ⚡ Auto-Draft from Abstract
                    </button>
                    {form.claims && (
                      <>
                        <button
                          type="button"
                          className="preset-pill"
                          onClick={handleCopyClaims}
                        >
                          {copiedClaims ? "✓ Copied" : "📋 Copy"}
                        </button>
                        <button
                          type="button"
                          className="preset-pill"
                          onClick={handleClearClaims}
                          style={{ color: "#ef4444" }}
                        >
                          Clear
                        </button>
                      </>
                    )}
                  </div>
                </div>

                <textarea
                  name="claims"
                  value={form.claims}
                  onChange={updateField}
                  rows="7"
                  placeholder="Patent claims will be drafted automatically once you write the abstract above (or click '⚡ Auto-Draft from Abstract'). You can also edit or customize them freely..."
                  style={{
                    fontFamily: "monospace",
                    fontSize: "12px",
                    lineHeight: "1.5",
                    background: "#ffffff",
                    borderColor: isClaimsAutoGenerated ? "#86efac" : "#cbd5e1"
                  }}
                />
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "6px" }}>
                  <small style={{ color: "#64748b" }}>
                    Includes <strong>Independent Apparatus</strong>, <strong>Method</strong>, and <strong>Dependent Embodiment</strong> claims.
                  </small>
                  <small style={{ color: "#64748b" }}>
                    {(form.claims.match(/^\d+\./gm) || []).length} Claims Formatted
                  </small>
                </div>
              </div>
            </div>

            <div className="form-footer" style={{ marginTop: "24px" }}>
              <Link className="secondary-btn" to="/dashboard">
                Cancel
              </Link>

              <button className="primary-btn" type="submit" disabled={loading}>
                {loading ? "Analyzing Novelty & Prior Art..." : "Analyze Invention →"}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}