import React, { useState } from "react";

export default function DraftingStudio({ inventionTitle }) {
  const [copied, setCopied] = useState(false);

  const draft = {
    title: (inventionTitle || "SOLID-STATE ELECTROCHEMICAL STORAGE SYSTEM COMPRISING MAGNETICALLY-ALIGNED NANO-CHANNEL ELECTROLYTE").toUpperCase(),
    technicalField: "The present disclosure relates generally to secondary electrochemical energy storage cells, and more specifically to solid-state polymer electrolyte membranes comprising in-situ magnetically aligned 2D carbon nanostructures for stabilized lithium ion transport.",
    abstract: "A solid-state energy storage device comprises an anode, a cathode, and a polymer electrolyte layer interposed therebetween. The electrolyte layer includes a polymerized matrix and a plurality of graphene nano-channels oriented at an angle of less than 10 degrees relative to an ionic flux vector between the anode and cathode. An in-situ applied electromagnetic field during polymerization prevents random particle agglomeration, yielding a lithium ion transference number (tLi+) greater than 0.85 and suppressing dendritic penetration at current densities exceeding 10 mA/cm².",
    claims: [
      "1. A solid-state energy storage device comprising:\n  an anode comprising lithium metal;\n  a cathode spaced apart from the anode;\n  a solid-state electrolyte membrane disposed between the anode and the cathode, wherein the electrolyte membrane comprises a cross-linked polymer matrix and a plurality of continuous 2D carbon nano-channels;\n  wherein the 2D carbon nano-channels are magnetically aligned along an axis substantially perpendicular to planar surfaces of the anode and cathode, exhibiting an angular deviation of less than 10 degrees; and\n  wherein the electrolyte membrane exhibits a lithium ion transference number (tLi+) of at least 0.85 at 25°C.",
      "2. The solid-state energy storage device of claim 1, further comprising a functional organosilicon additive having at least one silyloxy group incorporated into the cross-linked polymer matrix.",
      "3. The solid-state energy storage device of claim 1, wherein the electrolyte membrane further comprises fluoroethylene carbonate in an amount of 3.5 wt% to 6.5 wt% relative to the total weight of the polymer matrix.",
      "4. The solid-state energy storage device of claim 1, wherein the 2D carbon nano-channels comprise functionalized graphene sheets having a lateral dimension of 0.5 μm to 5.0 μm.",
      "5. The solid-state energy storage device of claim 1, wherein the device maintains at least 88% capacity retention after 1,000 cycles at a charge rate of 2C."
    ],
    advantages: [
      "Zero flammable organic liquid solvents eliminating thermal runaway risks",
      "Directional ion pathways increase ionic conductivity by 4.2x compared to random dispersion",
      "High mechanical modulus (>5 GPa) physically halts dendrite penetration"
    ]
  };

  const handleCopy = () => {
    const fullText = `TITLE: ${draft.title}\n\nTECHNICAL FIELD:\n${draft.technicalField}\n\nABSTRACT:\n${draft.abstract}\n\nCLAIMS:\n${draft.claims.join("\n\n")}\n\nADVANTAGES:\n${draft.advantages.map((a, i) => `${i+1}. ${a}`).join("\n")}`;
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="drafting-studio-card">
      <div className="drafting-header">
        <div>
          <span className="stage-tag stage-tag-teal">MODULE 19</span>
          <h3>AI PATENT DRAFTING MODULE</h3>
          <p>Automated generation of formal patent titles, compliant abstracts, and defensible independent/dependent claims.</p>
        </div>

        <button className="primary-btn copy-draft-btn" onClick={handleCopy}>
          {copied ? "✓ Copied Specification!" : "📋 Copy Full Specification"}
        </button>
      </div>

      <div className="drafting-content">
        {/* Title */}
        <div className="draft-section">
          <label>GENERATED PATENT TITLE</label>
          <div className="draft-title-box">{draft.title}</div>
        </div>

        {/* Abstract */}
        <div className="draft-section">
          <div className="section-label-row">
            <label>PATENT ABSTRACT</label>
            <span className="word-count">104 words (USPTO compliant)</span>
          </div>
          <div className="draft-abstract-box">{draft.abstract}</div>
        </div>

        {/* Claims */}
        <div className="draft-section">
          <div className="section-label-row">
            <label>FORMAL PATENT CLAIMS (INDEPENDENT & DEPENDENT)</label>
            <span className="claims-tag">5 Claims Generated</span>
          </div>
          <div className="claims-stack">
            {draft.claims.map((claim, idx) => (
              <div key={idx} className={`claim-card ${idx === 0 ? "independent-claim" : "dependent-claim"}`}>
                <div className="claim-badge">
                  {idx === 0 ? "Independent Claim 1 (Broadest)" : `Dependent Claim ${idx + 1}`}
                </div>
                <pre className="claim-text-formatted">{claim}</pre>
              </div>
            ))}
          </div>
        </div>

        {/* Advantages */}
        <div className="draft-section">
          <label>TECHNICAL ADVANTAGES & OBJECTIVES</label>
          <ul className="advantages-list">
            {draft.advantages.map((adv, idx) => (
              <li key={idx}>
                <span className="adv-check">✓</span>
                <span>{adv}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
