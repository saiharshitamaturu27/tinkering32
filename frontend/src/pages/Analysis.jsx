import { Link, useParams } from "react-router-dom";

function getInvention(id) {
  const inventions = JSON.parse(
    localStorage.getItem("inventions") || "[]"
  );

  return inventions.find((item) => item.id === id);
}

function ScoreCircle({ score, label }) {
  return (
    <div className="score-circle-wrapper">
      <div
        className="score-circle"
        style={{
          "--score": `${score * 3.6}deg`,
        }}
      >
        <div className="score-inner">
          <strong>{score}</strong>
          <span>/100</span>
        </div>
      </div>
      <h3>{label}</h3>
    </div>
  );
}

export default function Analysis() {
  const { id } = useParams();
  const invention = getInvention(id);

  if (!invention) {
    return (
      <div className="not-found">
        <h2>Invention not found</h2>
        <Link className="primary-btn" to="/dashboard">
          Back to Dashboard
        </Link>
      </div>
    );
  }

  const analysis = invention.analysis;

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <span>PatentAI</span>
        </div>

        <nav>
          <Link className="nav-link" to="/dashboard">
            <span>⌂</span> Dashboard
          </Link>

          <Link className="nav-link" to="/workflow">
            <span>⚡</span> 20-Step Workflow
          </Link>

          <Link className="nav-link" to="/new-invention">
            <span>＋</span> New Analysis
          </Link>

          <Link className="nav-link" to="/history">
            <span>◷</span> History
          </Link>
        </nav>
      </aside>

      <main className="main-content">
        <header className="analysis-header">
          <div>
            <div className="breadcrumb">
              Dashboard / Analysis
            </div>

            <h1>{invention.title}</h1>
            <p>{invention.field}</p>
          </div>

          <Link
            className="primary-btn"
            to={`/report/${invention.id}`}
          >
            View Full Report →
          </Link>
        </header>

        <div className="analysis-status">
          <span className="status-dot"></span>
          Analysis completed
          <span>•</span>
          {analysis.analyzedAt}
        </div>

        <section className="score-grid">
          <div className="score-card">
            <ScoreCircle
              score={analysis.novelty}
              label="Novelty Score"
            />
            <p>
              Indicates how distinct the submitted invention appears
              from the simulated prior-art dataset.
            </p>
          </div>

          <div className="score-card">
            <ScoreCircle
              score={analysis.uniqueness}
              label="Technical Uniqueness"
            />
            <p>
              Measures the uniqueness of the technical features
              described in the invention.
            </p>
          </div>

          <div className="score-card">
            <ScoreCircle
              score={analysis.potential}
              label="Patent Potential"
            />
            <p>
              Combined indicator based on novelty, uniqueness and
              similarity factors.
            </p>
          </div>
        </section>

        <section className="analysis-grid">
          <div className="panel">
            <div className="panel-header">
              <div>
                <h2>AI Assessment</h2>
                <p>Generated analysis summary</p>
              </div>

              <span className="assessment-badge">
                {analysis.assessment}
              </span>
            </div>

            <div className="assessment-content">
              <div className="assessment-item">
                <span>Novelty</span>
                <div className="progress">
                  <div
                    style={{
                      width: `${analysis.novelty}%`,
                    }}
                  />
                </div>
                <strong>{analysis.novelty}%</strong>
              </div>

              <div className="assessment-item">
                <span>Prior-art similarity</span>
                <div className="progress">
                  <div
                    style={{
                      width: `${analysis.similarity}%`,
                    }}
                  />
                </div>
                <strong>{analysis.similarity}%</strong>
              </div>

              <div className="assessment-item">
                <span>Technical uniqueness</span>
                <div className="progress">
                  <div
                    style={{
                      width: `${analysis.uniqueness}%`,
                    }}
                  />
                </div>
                <strong>{analysis.uniqueness}%</strong>
              </div>
            </div>

            <div className="ai-summary">
              <strong>AI Summary</strong>
              <p>
                The submitted invention demonstrates a measurable
                degree of technical differentiation based on the
                information provided. Some conceptual overlap with
                existing technologies may exist. Further professional
                prior-art and patentability review is recommended
                before filing.
              </p>
            </div>
          </div>

          <div className="panel">
            <div className="panel-header">
              <div>
                <h2>Detected Keywords</h2>
                <p>Important technical concepts</p>
              </div>
            </div>

            <div className="keyword-list">
              {analysis.keywords.map((keyword, index) => (
                <span key={index}>{keyword}</span>
              ))}
            </div>

            <div className="concept-box">
              <span>AI Insight</span>
              <p>
                These concepts can be used to refine your patent
                search and identify related technical documents.
              </p>
            </div>
          </div>
        </section>

        <section className="panel prior-art-panel">
          <div className="panel-header">
            <div>
              <h2>Potential Prior-Art Matches</h2>
              <p>
                Simulated references identified from the local demo
                dataset.
              </p>
            </div>
          </div>

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Reference</th>
                  <th>Year</th>
                  <th>Similarity</th>
                  <th>Indicator</th>
                </tr>
              </thead>

              <tbody>
                {analysis.priorArt.map((item, index) => (
                  <tr key={index}>
                    <td>
                      <strong>{item.title}</strong>
                    </td>

                    <td>{item.year}</td>

                    <td>
                      <div className="table-progress">
                        <div>
                          <span
                            style={{
                              width: `${item.similarity}%`,
                            }}
                          />
                        </div>
                        {item.similarity}%
                      </div>
                    </td>

                    <td>
                      <span className="match-badge">
                        {item.similarity >= 70
                          ? "Review"
                          : "Low overlap"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}