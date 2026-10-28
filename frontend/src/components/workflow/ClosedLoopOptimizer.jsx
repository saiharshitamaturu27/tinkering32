import React, { useState } from "react";

export default function ClosedLoopOptimizer({ onOptimizationComplete }) {
  const [selectedOptimizations, setSelectedOptimizations] = useState([]);
  const [isRechecking, setIsRechecking] = useState(false);
  const [currentScore, setCurrentScore] = useState(68);
  const [iteration, setIteration] = useState(1);

  const availableTweaks = [
    {
      id: "tweak-1",
      title: "Introduce Magnetic Alignment Parameter (0.5T to 1.8T)",
      description: "Restricts Claim 1 to exclude random dispersion art (sidesteps US10490852).",
      scoreBoost: 9,
      category: "Process Constraint"
    },
    {
      id: "tweak-2",
      title: "Specify Fluoroethylene Carbonate Concentration Window (4.2–5.8 wt%)",
      description: "Overcomes broad anticipation by claiming a non-obvious critical stoichiometry range.",
      scoreBoost: 5,
      category: "Composition Range"
    },
    {
      id: "tweak-3",
      title: "Add Secondary Functional Limitation (Transference tLi+ >= 0.88)",
      description: "Proves unexpected technical result under 35 U.S.C. 103 (Non-Obviousness).",
      scoreBoost: 8,
      category: "Technical Effect"
    }
  ];

  const handleToggleTweak = (id) => {
    if (selectedOptimizations.includes(id)) {
      setSelectedOptimizations(selectedOptimizations.filter((item) => item !== id));
    } else {
      setSelectedOptimizations([...selectedOptimizations, id]);
    }
  };

  const handleRunRecheck = () => {
    setIsRechecking(true);
    setTimeout(() => {
      let boost = selectedOptimizations.reduce((acc, id) => {
        const item = availableTweaks.find((t) => t.id === id);
        return acc + (item ? item.scoreBoost : 0);
      }, 0);

      const newScore = Math.min(96, 68 + boost);
      setCurrentScore(newScore);
      setIteration((prev) => prev + 1);
      setIsRechecking(false);

      if (newScore >= 80 && onOptimizationComplete) {
        onOptimizationComplete(newScore);
      }
    }, 1000);
  };

  const isSatisfactory = currentScore >= 80;

  return (
    <div className="closed-loop-sandbox-card">
      <div className="sandbox-header">
        <div>
          <span className="stage-tag stage-tag-red">MODULE 16 (CLOSED LOOP)</span>
          <h3>ITERATIVE NOVELTY OPTIMIZATION ENGINE</h3>
          <p>Closed-loop feedback: tweak features, recheck art, and iterate until novelty reaches patentability threshold.</p>
        </div>
        <div className="iteration-badge">
          Iteration #{iteration} • Score: <strong style={{ color: isSatisfactory ? "#facc15" : "#f97316" }}>{currentScore}/100</strong>
        </div>
      </div>

      {/* Visual Loop Tracker */}
      <div className="loop-tracker-strip">
        <div className="tracker-step completed">1. Original Idea</div>
        <div className="tracker-arrow">→</div>
        <div className="tracker-step completed">2. Analyze Novelty</div>
        <div className="tracker-arrow">→</div>
        <div className={`tracker-step ${selectedOptimizations.length > 0 ? "active" : ""}`}>
          3. Modify Features ({selectedOptimizations.length} active)
        </div>
        <div className="tracker-arrow">→</div>
        <div className={`tracker-step ${isRechecking ? "running" : ""}`}>4. Recheck Art</div>
        <div className="tracker-arrow">→</div>
        <div className={`tracker-gateway ${isSatisfactory ? "passed" : "pending"}`}>
          {isSatisfactory ? "✓ Novelty >= 80% (SATISFIED)" : "⚠ Novelty < 80% (LOOP BACK)"}
        </div>
      </div>

      {/* Optimization Toggles */}
      <div className="tweak-selection-section">
        <h4>Select AI Improvement Recommendations to Apply:</h4>
        <div className="tweaks-grid">
          {availableTweaks.map((tweak) => {
            const isSelected = selectedOptimizations.includes(tweak.id);
            return (
              <div
                key={tweak.id}
                className={`tweak-card ${isSelected ? "selected" : ""}`}
                onClick={() => handleToggleTweak(tweak.id)}
              >
                <div className="tweak-top">
                  <span className="tweak-category">{tweak.category}</span>
                  <span className="tweak-boost" style={{ color: "#facc15", fontWeight: "800" }}>+{tweak.scoreBoost}% Novelty</span>
                </div>
                <h5>{tweak.title}</h5>
                <p>{tweak.description}</p>
                <div className="tweak-checkbox">
                  <input type="checkbox" checked={isSelected} readOnly />
                  <span>{isSelected ? "Applied to Claim Set" : "Click to Apply"}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Action Footer */}
      <div className="sandbox-footer">
        <div className="sandbox-summary">
          <span>Current Novelty Status: </span>
          <strong style={{ color: isSatisfactory ? "#facc15" : "#ec4899" }}>
            {isSatisfactory ? "Patentable (Threshold Exceeded)" : "Vulnerable to Obviousness Rejections"}
          </strong>
        </div>

        <button
          className="primary-btn glow-btn"
          onClick={handleRunRecheck}
          disabled={isRechecking || selectedOptimizations.length === 0}
        >
          {isRechecking ? "Rechecking Against 1.8M Patents..." : "Recheck Against Prior Art ⟳"}
        </button>
      </div>
    </div>
  );
}
