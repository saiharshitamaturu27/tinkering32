import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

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

  let novelty = 55 + (uniqueWords.length % 35);

  if (text.includes("novel")) novelty += 5;
  if (text.includes("machine learning")) novelty += 4;
  if (text.includes("artificial intelligence")) novelty += 4;
  if (text.includes("iot")) novelty += 3;

  novelty = Math.min(96, novelty);

  const similarity = Math.max(12, 100 - novelty + (text.length % 12));

  const uniqueness = Math.min(
    95,
    Math.round(novelty * 0.75 + (uniqueWords.length % 20))
  );

  const potential = Math.round(
    novelty * 0.4 + uniqueness * 0.35 + (100 - similarity) * 0.25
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
        ].includes(word)
    )
    .slice(0, 8);

  const priorArt = [
    {
      title: "Intelligent Technology-Based System",
      similarity: Math.min(92, similarity + 9),
      year: 2023,
    },
    {
      title: "Automated Data Processing Architecture",
      similarity: Math.min(87, similarity + 3),
      year: 2022,
    },
    {
      title: "Adaptive Computing Method",
      similarity: Math.max(18, similarity - 7),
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

  const [loading, setLoading] = useState(false);

  const updateField = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const submit = (e) => {
    e.preventDefault();

    if (
      !form.title ||
      !form.field ||
      !form.abstract ||
      !form.description ||
      !form.claims
    ) {
      alert("Please complete all fields.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const invention = {
        id: Date.now().toString(),
        title: form.title,
        field: form.field,
        abstract: form.abstract,
        description: form.description,
        claims: form.claims,
        createdAt: new Date().toLocaleDateString(),
      };

      invention.analysis = generateAnalysis(invention);

      const inventions = JSON.parse(
        localStorage.getItem("inventions") || "[]"
      );

      inventions.unshift(invention);

      localStorage.setItem("inventions", JSON.stringify(inventions));

      navigate(`/analysis/${invention.id}`);
    }, 1000);
  };

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-icon">P</div>
          <span>PatentAI</span>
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

      <main className="main-content">
        <header className="topbar">
          <div>
            <h1>New Patent Analysis</h1>
            <p>Describe your invention for AI-powered evaluation.</p>
          </div>
        </header>

        <div className="form-panel">
          <div className="form-heading">
            <span className="form-number">01</span>
            <div>
              <h2>Invention Details</h2>
              <p>Provide enough technical information for analysis.</p>
            </div>
          </div>

          <form onSubmit={submit}>
            <div className="form-grid">
              <div className="form-group full">
                <label>Invention Title *</label>
                <input
                  name="title"
                  value={form.title}
                  onChange={updateField}
                  placeholder="e.g. AI-Based Smart Traffic Prediction System"
                />
              </div>

              <div className="form-group full">
                <label>Technical Field *</label>
                <input
                  name="field"
                  value={form.field}
                  onChange={updateField}
                  placeholder="e.g. Artificial Intelligence, IoT, Healthcare"
                />
              </div>

              <div className="form-group full">
                <label>Abstract *</label>
                <textarea
                  name="abstract"
                  value={form.abstract}
                  onChange={updateField}
                  rows="4"
                  placeholder="Briefly explain what your invention does..."
                />
                <small>
                  {form.abstract.length} characters
                </small>
              </div>

              <div className="form-group full">
                <label>Detailed Description *</label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={updateField}
                  rows="7"
                  placeholder="Explain how the invention works, its components, workflow, and technical implementation..."
                />
              </div>

              <div className="form-group full">
                <label>Patent Claims *</label>
                <textarea
                  name="claims"
                  value={form.claims}
                  onChange={updateField}
                  rows="6"
                  placeholder="Describe the main technical features or claims that make your invention different..."
                />
              </div>
            </div>

            <div className="form-footer">
              <Link className="secondary-btn" to="/dashboard">
                Cancel
              </Link>

              <button className="primary-btn" type="submit">
                {loading ? "Analyzing..." : "Analyze Invention →"}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}