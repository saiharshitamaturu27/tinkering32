import React from "react";

export default function NoveltyGauge({
  score = 76,
  featureScore = 78,
  functionalScore = 74,
  relationshipScore = 82,
  claimDiffScore = 71
}) {
  // SVG semi-circle gauge calculation
  // Angle from -90 to +90 degrees (180 total)
  const angle = -90 + (score / 100) * 180;
  const radius = 80;
  const strokeWidth = 14;

  const getScoreColor = (val) => {
    if (val < 50) return "#ef4444";
    if (val < 75) return "#f59e0b";
    return "#10b981";
  };

  return (
    <div className="novelty-gauge-card">
      <div className="gauge-card-header">
        <span className="stage-tag stage-tag-purple">MODULE 11</span>
        <h3>NOVELTY SCORING ENGINE</h3>
        <p>Quantitative multi-dimensional divergence measurement against active prior-art dataset.</p>
      </div>

      <div className="gauge-main-row">
        {/* SVG Semi-Circle Dial */}
        <div className="gauge-visual-container">
          <svg width="220" height="135" viewBox="0 0 220 135" className="gauge-svg">
            <defs>
              <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ef4444" />
                <stop offset="50%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#10b981" />
              </linearGradient>
            </defs>

            {/* Background Arc */}
            <path
              d="M 25 110 A 85 85 0 0 1 195 110"
              fill="none"
              stroke="#1e293b"
              strokeWidth={strokeWidth}
              strokeLinecap="round"
            />

            {/* Colored Value Arc */}
            <path
              d="M 25 110 A 85 85 0 0 1 195 110"
              fill="none"
              stroke="url(#gaugeGradient)"
              strokeWidth={strokeWidth}
              strokeDasharray="267"
              strokeDashoffset={267 - (267 * (score / 100))}
              strokeLinecap="round"
              className="gauge-arc-animated"
            />

            {/* Needle */}
            <g transform={`translate(110, 110) rotate(${angle})`}>
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="-72"
                stroke="#f8fafc"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <circle cx="0" cy="0" r="7" fill="#f8fafc" />
              <circle cx="0" cy="0" r="3" fill="#0f172a" />
            </g>

            {/* Range markers */}
            <text x="25" y="128" fill="#ef4444" fontSize="10" fontWeight="bold">LOW</text>
            <text x="110" y="128" fill="#f59e0b" fontSize="10" fontWeight="bold" textAnchor="middle">MED</text>
            <text x="195" y="128" fill="#10b981" fontSize="10" fontWeight="bold" textAnchor="end">HIGH</text>
          </svg>

          <div className="gauge-center-text">
            <span className="gauge-number" style={{ color: getScoreColor(score) }}>{score}%</span>
            <span className="gauge-label">Relative Novelty</span>
          </div>
        </div>

        {/* Sub-Score Bars */}
        <div className="sub-scores-container">
          <div className="sub-score-item">
            <div className="sub-score-header">
              <span>Feature Uniqueness Score</span>
              <strong>{featureScore}%</strong>
            </div>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: `${featureScore}%`, backgroundColor: "#8b5cf6" }} />
            </div>
          </div>

          <div className="sub-score-item">
            <div className="sub-score-header">
              <span>Functional Uniqueness Score</span>
              <strong>{functionalScore}%</strong>
            </div>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: `${functionalScore}%`, backgroundColor: "#3b82f6" }} />
            </div>
          </div>

          <div className="sub-score-item">
            <div className="sub-score-header">
              <span>Relationship Uniqueness Score</span>
              <strong>{relationshipScore}%</strong>
            </div>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: `${relationshipScore}%`, backgroundColor: "#f59e0b" }} />
            </div>
          </div>

          <div className="sub-score-item">
            <div className="sub-score-header">
              <span>Claim Difference Score</span>
              <strong>{claimDiffScore}%</strong>
            </div>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: `${claimDiffScore}%`, backgroundColor: "#10b981" }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
