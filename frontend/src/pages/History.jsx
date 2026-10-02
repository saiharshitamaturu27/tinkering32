import { Link, useNavigate } from "react-router-dom";

export default function History() {
  const navigate = useNavigate();

  const inventions = JSON.parse(
    localStorage.getItem("inventions") || "[]"
  );

  const deleteInvention = (id) => {
    const confirmed = window.confirm(
      "Delete this invention from your local history?"
    );

    if (!confirmed) return;

    const updated = inventions.filter((item) => item.id !== id);

    localStorage.setItem("inventions", JSON.stringify(updated));

    navigate("/history");
  };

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

          <Link className="nav-link active" to="/history">
            <span>◷</span> History
          </Link>
        </nav>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h1>Analysis History</h1>
            <p>View your previously analyzed inventions.</p>
          </div>

          <Link className="primary-btn small-btn" to="/new-invention">
            + New Analysis
          </Link>
        </header>

        <section className="panel">
          {inventions.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">◷</div>
              <h3>No analysis history</h3>
              <p>
                Your submitted inventions will appear here.
              </p>
              <Link className="primary-btn" to="/new-invention">
                Start Analysis
              </Link>
            </div>
          ) : (
            <div className="history-list">
              {inventions.map((item) => (
                <div className="history-card" key={item.id}>
                  <div className="history-icon">P</div>

                  <div className="history-main">
                    <h3>{item.title}</h3>

                    <p>{item.field}</p>

                    <small>
                      Created: {item.createdAt}
                    </small>
                  </div>

                  <div className="history-score">
                    <span>Novelty</span>
                    <strong>
                      {item.analysis?.novelty || 0}%
                    </strong>
                  </div>

                  <div className="history-score">
                    <span>Potential</span>
                    <strong>
                      {item.analysis?.potential || 0}%
                    </strong>
                  </div>

                  <div className="history-actions">
                    <Link
                      to={`/analysis/${item.id}`}
                      className="view-btn"
                    >
                      View
                    </Link>

                    <button
                      className="delete-btn"
                      onClick={() => deleteInvention(item.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}