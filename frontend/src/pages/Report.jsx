import { Link, useParams } from "react-router-dom";

function getInvention(id) {
  const inventions = JSON.parse(
    localStorage.getItem("inventions") || "[]"
  );

  return inventions.find((item) => item.id === id);
}

export default function Report() {
  const { id } = useParams();

  const invention = getInvention(id);

  if (!invention) {
    return (
      <div className="not-found">
        <h2>Report not found</h2>
        <Link className="primary-btn" to="/dashboard">
          Back to Dashboard
        </Link>
      </div>
    );
  }

  const analysis = invention.analysis;

  const printReport = () => {
    window.print();
  };

  return (
    <div className="app-layout">
      <aside className="sidebar no-print">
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

      <main className="main-content report-page">
        <header className="topbar no-print">
          <div>
            <h1>Patent Analysis Report</h1>
            <p>Generated locally by PatentAI.</p>
          </div>

          <div className="button-group">
            <Link
              className="secondary-btn"
              to={`/analysis/${invention.id}`}
            >
              ← Back
            </Link>

            <button
              className="primary-btn"
              onClick={printReport}
            >
              Print / Save PDF
            </button>
          </div>
        </header>

        <section className="report-cover">
          <div className="report-logo">
            <div className="brand-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>
            <span>PatentAI</span>
          </div>

          <span className="report-label">
            AI PATENT ANALYSIS REPORT
          </span>

          <h1>{invention.title}</h1>

          <p>{invention.field}</p>

          <div className="report-date">
            Analysis date: {analysis.analyzedAt}
          </div>
        </section>

        <section className="report-section">
          <h2>Executive Summary</h2>

          <p>
            This report presents a frontend-generated demonstration
            of patent novelty, similarity, technical uniqueness and
            patent potential indicators based on the submitted
            invention description.
          </p>

          <div className="report-assessment">
            <strong>Overall Assessment</strong>
            <span>{analysis.assessment}</span>
          </div>
        </section>

        <section className="report-section">
          <h2>Analysis Scores</h2>

          <div className="report-score-grid">
            <div>
              <span>Novelty</span>
              <strong>{analysis.novelty}%</strong>
            </div>

            <div>
              <span>Prior-Art Similarity</span>
              <strong>{analysis.similarity}%</strong>
            </div>

            <div>
              <span>Technical Uniqueness</span>
              <strong>{analysis.uniqueness}%</strong>
            </div>

            <div>
              <span>Patent Potential</span>
              <strong>{analysis.potential}%</strong>
            </div>
          </div>
        </section>

        <section className="report-section">
          <h2>Invention Information</h2>

          <div className="report-info">
            <div>
              <strong>Abstract</strong>
              <p>{invention.abstract}</p>
            </div>

            <div>
              <strong>Detailed Description</strong>
              <p>{invention.description}</p>
            </div>

            <div>
              <strong>Patent Claims</strong>
              <p>{invention.claims}</p>
            </div>
          </div>
        </section>

        <section className="report-section">
          <h2>Detected Technical Keywords</h2>

          <div className="keyword-list">
            {analysis.keywords.map((keyword, index) => (
              <span key={index}>{keyword}</span>
            ))}
          </div>
        </section>

        <section className="report-section">
          <h2>Prior-Art Indicators</h2>

          <table className="report-table">
            <thead>
              <tr>
                <th>Reference</th>
                <th>Year</th>
                <th>Similarity</th>
              </tr>
            </thead>

            <tbody>
              {analysis.priorArt.map((item, index) => (
                <tr key={index}>
                  <td>{item.title}</td>
                  <td>{item.year}</td>
                  <td>{item.similarity}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="report-warning">
          <strong>Important Notice</strong>
          <p>
            This application is a project demonstration and does
            not constitute legal advice, a legal patentability
            opinion, or an official patent search. Actual patent
            decisions should be based on professional examination
            and authoritative patent databases.
          </p>
        </section>

        <footer className="report-footer">
          PatentAI — AI Patent Potential & Novelty Checker
        </footer>
      </main>
    </div>
  );
}