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
    if (val < 50) return "#ec4899"; // Electric Pink
    if (val < 75) return "#f97316"; // Sunset Orange
    return "#facc15"; // Cyber Yellow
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
                <stop offset="0%" stopColor="#ec4899" />
                <stop offset="50%" stopColor="#f97316" />
                <stop offset="100%" stopColor="#facc15" />
              </linearGradient>
              <filter id="gaugeGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Background Arc */}
            <path
              d="M 25 110 A 85 85 0 0 1 195 110"
              fill="none"
              stroke="rgba(255, 255, 255, 0.08)"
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
              filter="url(#gaugeGlow)"
              className="gauge-arc-animated"
            />

            {/* Needle */}
            <g transform={`translate(110, 110) rotate(${angle})`}>
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="-72"
                stroke="#ffffff"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <circle cx="0" cy="0" r="7" fill="#facc15" />
              <circle cx="0" cy="0" r="3" fill="#070a12" />
            </g>

            {/* Range markers */}
            <text x="25" y="128" fill="#ec4899" fontSize="10" fontWeight="800">LOW</text>
            <text x="110" y="128" fill="#f97316" fontSize="10" fontWeight="800" textAnchor="middle">MED</text>
            <text x="195" y="128" fill="#facc15" fontSize="10" fontWeight="800" textAnchor="end">HIGH</text>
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
              <strong style={{ color: "#ec4899" }}>{featureScore}%</strong>
            </div>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: `${featureScore}%`, background: "linear-gradient(90deg, #ec4899, #f43f5e)" }} />
            </div>
          </div>

          <div className="sub-score-item">
            <div className="sub-score-header">
              <span>Functional Uniqueness Score</span>
              <strong style={{ color: "#f97316" }}>{functionalScore}%</strong>
            </div>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: `${functionalScore}%`, background: "linear-gradient(90deg, #f97316, #fb923c)" }} />
            </div>
          </div>

          <div className="sub-score-item">
            <div className="sub-score-header">
              <span>Relationship Uniqueness Score</span>
              <strong style={{ color: "#facc15" }}>{relationshipScore}%</strong>
            </div>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: `${relationshipScore}%`, background: "linear-gradient(90deg, #facc15, #fde047)" }} />
            </div>
          </div>

          <div className="sub-score-item">
            <div className="sub-score-header">
              <span>Claim Difference Score</span>
              <strong style={{ color: "#ff2a85" }}>{claimDiffScore}%</strong>
            </div>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: `${claimDiffScore}%`, background: "linear-gradient(90deg, #ec4899 0%, #f97316 50%, #facc15 100%)" }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
