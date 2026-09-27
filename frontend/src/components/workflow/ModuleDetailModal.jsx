import React from "react";

export const MODULE_DEFINITIONS = {
  1: {
    id: 1,
    title: "1. USER & INVENTION INPUT MODULE",
    category: "Ingestion",
    color: "#3b82f6",
    badge: "Input",
    description: "Accepts multi-modal invention disclosures including unstructured text, structured forms, PDFs, technical drawings, and CAD schematics.",
    features: [
      "User Registration & Secure Authentication (JWT / OAuth2)",
      "Multi-modal Upload: Text, PDF, DOCX, JPG/PNG schematics",
      "Automatic OCR for technical diagrams & drawings",
      "Draft autosave & invention versioning"
    ],
    sampleData: {
      inputMethod: "Multi-Format Ingestion",
      supportedFiles: ["PDF Specification", "Visio/PNG Schematics", "Claim Draft .txt"],
      status: "Verified & Pre-processed"
    }
  },
  2: {
    id: 2,
    title: "2. INVENTION UNDERSTANDING MODULE",
    category: "Ingestion",
    color: "#10b981",
    badge: "NLP / Understanding",
    description: "Deep natural language processing to extract core technical semantics, identify constituent components, system operations, and formulate the problem-solution pair.",
    features: [
      "Context-aware text preprocessing & token normalization",
      "Technical terminology & domain ontology extraction",
      "Component & Function semantic decomposition",
      "Automatic Problem-Solution pair extraction"
    ],
    sampleData: {
      detectedProblem: "Thermal runaway and low energy density in high-discharge lithium-ion batteries.",
      detectedSolution: "Solid-state electrolyte with self-aligning graphene nano-channels for stabilized ion transport.",
      componentsFound: ["Graphene nano-channel matrix", "Solid-state polymer electrolyte", "Lithium metal anode", "Cathode collector"]
    }
  },
  3: {
    id: 3,
    title: "3. TECHNICAL FEATURE EXTRACTION MODULE",
    category: "Ingestion",
    color: "#f59e0b",
    badge: "Extraction",
    description: "Decomposes the invention disclosure into discrete, patent-examiner style technical features and claim elements mapped to their specific functional objectives.",
    features: [
      "Feature decomposition into atomic structural units",
      "Component-Function-Objective matrix mapping",
      "Claim element segmentation (preamble, transitional phrase, body)",
      "Technical objective & performance metric tagging"
    ],
    sampleData: {
      extractedFeatures: [
        { id: "F1", name: "Anode Interface", role: "Prevents dendrite penetration up to 10mA/cm²" },
        { id: "F2", name: "Nano-channel Array", role: "Constrains directional Li+ flux" },
        { id: "F3", name: "Thermal Barrier Layer", role: "Dissipates localized heat hotspots >150°C" }
      ]
    }
  },
  4: {
    id: 4,
    title: "4. INVENTION KNOWLEDGE GRAPH MODULE",
    category: "Ingestion",
    color: "#8b5cf6",
    badge: "Knowledge Graph",
    description: "Constructs an ontological semantic graph representing components, functions, physical interactions, and workflow sequences as nodes and directed edges.",
    features: [
      "Component Nodes (structural elements, materials, geometries)",
      "Function Nodes (operations, transformations, states)",
      "Directed relationship edges (controls, encapsulates, powers, inhibits)",
      "Graph-based technical workflow representation"
    ],
    sampleData: {
      nodesCount: 14,
      edgesCount: 22,
      centralityMetric: "Electrolyte Matrix (Degree: 7, Betweenness: 0.84)"
    }
  },
  5: {
    id: 5,
    title: "5. INTELLIGENT PATENT RETRIEVAL MODULE",
    category: "Retrieval",
    color: "#2563eb",
    badge: "Search & Retrieval",
    description: "Executes multi-database hybrid retrieval combining keyword queries, high-dimensional semantic embeddings (FAISS/Dense Vector), and cross-domain patent classification.",
    features: [
      "Simultaneous querying across USPTO, EPO, WIPO, JPO, CNIPA, Google Patents",
      "Dense semantic vector search via patent-domain embeddings",
      "Boolean keyword & CPC/IPC classification filtering (H01M 10/056, B82Y 30/00)",
      "Cross-domain search & international patent family grouping"
    ],
    sampleData: {
      queriedDatabases: ["Google Patents", "USPTO", "WIPO PATENTSCOPE", "EPO Espacenet", "JPO", "CNIPA"],
      candidatesRetrieved: 1842,
      filteredMatches: 18
    }
  },
  6: {
    id: 6,
    title: "6. PRIOR-ART ANALYSIS MODULE",
    category: "Prior Art",
    color: "#059669",
    badge: "Prior Art",
    description: "Evaluates candidate prior art citations, applies date-aware priority date filtering, and ranks documents based on structural and contextual relevance.",
    features: [
      "Similar patent identification & deep citation screening",
      "Prior art ranking using weighted relevance heuristics",
      "Date-aware filtering (Priority date, non-patent literature timeline)",
      "Prior-art coverage density analysis"
    ],
    sampleData: {
      topPriorArt: [
        { patentId: "US-10490852-B2", title: "Solid electrolyte with carbon nanomaterials", similarity: 79, year: 2022 },
        { patentId: "EP-3891823-A1", title: "Nanostructured battery separator membrane", similarity: 71, year: 2021 },
        { patentId: "WO-2023-018241", title: "Lithium metal cell with oriented ionic paths", similarity: 65, year: 2023 }
      ]
    }
  },
  7: {
    id: 7,
    title: "7. FEATURE-LEVEL COMPARISON ENGINE",
    category: "Prior Art",
    color: "#1d4ed8",
    badge: "Comparison",
    description: "Performs granular element-by-element comparisons between the user's technical features and specific claim limitations in cited prior art documents.",
    features: [
      "Feature-to-feature similarity matrix calculation",
      "Function comparison & equivalence analysis (Doctrine of Equivalents)",
      "Component parameter & threshold comparison",
      "Claim-element mapping with color-coded concordance"
    ],
    sampleData: {
      mappedLimitations: [
        { element: "Porous graphene lattice", status: "Anticipated by US-10490852", overlap: 88 },
        { element: "Self-healing polymer binder", status: "Novel / Differentiating", overlap: 21 },
        { element: "Interfacial ionic barrier", status: "Partially Anticipated", overlap: 58 }
      ]
    }
  },
  8: {
    id: 8,
    title: "8. TECHNICAL RELATIONSHIP NOVELTY ENGINE",
    category: "Prior Art",
    color: "#ea580c",
    badge: "Relationship Engine",
    description: "Evaluates whether the interaction sequences, structural hierarchies, and causal dependencies between components differ from known prior combinations.",
    features: [
      "Inter-component relationship topology comparison",
      "Process & sequence novelty comparison",
      "Technical dependency & constraint analysis",
      "Unique relationship and synergy detection"
    ],
    sampleData: {
      uniqueRelDetected: "Synergistic ion acceleration observed when graphene lattice is directly cross-linked to polymer backbone (Not found in prior art)."
    }
  },
  9: {
    id: 9,
    title: "9. MULTI-PATENT COMBINATION ANALYSIS",
    category: "Prior Art",
    color: "#db2777",
    badge: "Combination Engine",
    description: "Determines if an examiner could combine two or more distinct prior art references (e.g. Reference A + Reference B) under 35 U.S.C. 103 / EPO Article 56 to invalidate novelty.",
    features: [
      "Multiple prior-art combination generator (Pairwise & 3-way)",
      "Cumulative feature coverage mapping across reference sets",
      "Combined prior-art detection with motivation-to-combine heuristics",
      "Prior-art coverage union graph"
    ],
    sampleData: {
      combinationRisk: "High risk if US-10490852 is combined with EP-3891823; covers 84% of preamble & feature 1."
    }
  },
  10: {
    id: 10,
    title: "10. NOVELTY GAP DETECTION ENGINE",
    category: "Prior Art",
    color: "#0d9488",
    badge: "Gap Detection",
    description: "Identifies unclaimed or unaddressed white spaces in the technical domain—highlighting exact features or parameter ranges missing from all retrieved prior art.",
    features: [
      "Existing technology capability mapping",
      "Missing feature detection in existing literature",
      "Unexplored combination and parameter window detection",
      "Innovation-gap identification & patent whitespace visualization"
    ],
    sampleData: {
      primaryGap: "No cited reference discloses high-density graphene nano-channels operating above 4.5V with zero cobalt chemistry."
    }
  },
  11: {
    id: 11,
    title: "11. NOVELTY SCORING ENGINE",
    category: "Scoring",
    color: "#9333ea",
    badge: "Scoring",
    description: "Calculates an objective, multi-dimensional quantitative novelty score aggregating feature, functional, relationship, and claim-level divergence metrics.",
    features: [
      "Feature Uniqueness Score (0–100)",
      "Functional Uniqueness Score (0–100)",
      "Relationship Uniqueness Score (0–100)",
      "Claim Difference Score & Overall Relative Novelty Gauge"
    ],
    sampleData: {
      overallNovelty: 76,
      featureScore: 78,
      functionalScore: 74,
      relationshipScore: 82,
      claimDiffScore: 71
    }
  },
  12: {
    id: 12,
    title: "12. INVENTIVE-STEP ANALYSIS",
    category: "Scoring",
    color: "#16a34a",
    badge: "Inventive Step",
    description: "Evaluates the non-obviousness of the invention by analyzing unexpected technical results, problem-solution formulation, and secondary considerations of non-obviousness.",
    features: [
      "Technical improvement & performance leap verification",
      "Obviousness indicators (TSM test, reasonable expectation of success)",
      "Problem-Solution approach mapping (EPO style)",
      "Technical effect quantification (Problem -> Solution -> Effect)"
    ],
    sampleData: {
      inventiveStepConfidence: "Strong",
      unexpectedResult: "4.2x increase in lithium ion transference number at room temperature without degradation.",
      obviousnessRisk: "Low (No teaching or suggestion in primary reference to modify pore size below 2nm)"
    }
  },
  13: {
    id: 13,
    title: "13. CLAIM VULNERABILITY ANALYSIS",
    category: "Scoring",
    color: "#2563eb",
    badge: "Vulnerability",
    description: "Dissects the proposed patent claims into discrete limitations and calculates a vulnerability index representing risk of rejection under novelty or obviousness.",
    features: [
      "Claim limitation decomposition & atomic tagging",
      "Prior-art mapping per limitation",
      "Vulnerable limitation detection (amber/red flags)",
      "Claim coverage & vulnerability visualization (Doughnut metric)"
    ],
    sampleData: {
      vulnerabilityPercentage: 78,
      strongLimitations: ["Limitation 1b: Nano-channel orientation within 5 degrees", "Limitation 1d: Polymer cross-linking density >85%"],
      vulnerableLimitations: ["Limitation 1a: Graphene sheet substrate (Over-broad, cited in 14 patents)"]
    }
  },
  14: {
    id: 14,
    title: "14. EXPLAINABLE AI MODULE",
    category: "Scoring",
    color: "#d97706",
    badge: "Explainable AI",
    description: "Provides transparent, human-auditable reasoning for every similarity and difference score, citing exact paragraphs, figures, and claims from prior art documents.",
    features: [
      "Granular 'Why is it Similar?' breakdown with cited text",
      "Granular 'Why is it Different?' novel distinction evidence",
      "Evidence for each quantitative score",
      "Direct excerpts from USPTO, EPO, and WIPO filings"
    ],
    sampleData: {
      similarityProof: "US-10490852, Col. 4, line 12: 'graphene oxide flakes dispersed in polyethylene oxide matrix'.",
      noveltyProof: "Present disclosure introduces in-situ electromagnetic alignment during UV curing, absent in all cited art."
    }
  },
  15: {
    id: 15,
    title: "15. INNOVATION IMPROVEMENT ENGINE",
    category: "Scoring",
    color: "#7c3aed",
    badge: "Improvement",
    description: "Suggests actionable technical design modifications, alternative materials, and narrower functional constraints to sidestep conflicting prior art.",
    features: [
      "Identification of weak & overlapping claim features",
      "AI-suggested technical alternatives & fallback positions",
      "Alternative physical implementations & parameter ranges",
      "Instant rechecking of proposed alternatives against prior art"
    ],
    sampleData: {
      recommendations: [
        "Narrow Claim 1 to specify magnetic alignment field strength of 0.5T to 1.8T.",
        "Add secondary functional limitation regarding ionic conductivity > 2.5 mS/cm at -20°C."
      ]
    }
  },
  16: {
    id: 16,
    title: "16. ITERATIVE NOVELTY OPTIMIZATION (CLOSED LOOP)",
    category: "Optimization",
    color: "#dc2626",
    badge: "Closed Loop",
    description: "A continuous feedback loop that feeds improvement recommendations back into the technical feature set, automatically re-evaluating novelty until the threshold is met.",
    features: [
      "Closed loop: Original Idea -> Analyze -> Modify -> Recheck -> Score Increases",
      "Automated decision gateway: 'Is Novelty Satisfactory?' (>80%)",
      "Iterative history tracking & differential score logs",
      "Prevents filing premature or vulnerable patent applications"
    ],
    sampleData: {
      initialScore: 68,
      afterIteration1: 76,
      afterIteration2: 85,
      loopStatus: "Satisfied (Gate passed: Proceeding to Step 17)"
    }
  },
  17: {
    id: 17,
    title: "17. PATENTABILITY ASSESSMENT MODULE",
    category: "Patentability",
    color: "#16a34a",
    badge: "Patentability Score",
    description: "Synthesizes novelty, inventive step, and industrial applicability indicators to produce an authoritative patentability readiness score and filing recommendation.",
    features: [
      "Comprehensive Novelty Assessment (35 U.S.C. 102)",
      "Inventive-Step & Non-Obviousness Assessment (35 U.S.C. 103)",
      "Industrial Applicability Indicators (35 U.S.C. 101)",
      "Overall Patentability Confidence Score: 85 / 100"
    ],
    sampleData: {
      patentabilityScore: 85,
      confidence: "High",
      grantProbability: "82% within first 2 office actions",
      jurisdictionCheck: { USPTO: "Ready", EPO: "Ready", CNIPA: "Ready" }
    }
  },
  18: {
    id: 18,
    title: "18. PATENT LANDSCAPE & VISUALIZATION",
    category: "Analytics",
    color: "#1e3a8a",
    badge: "Landscape",
    description: "Generates macro-level competitive patent landscapes including timeline evolution trends, technology clusters, competitor assignees, and white-space heatmaps.",
    features: [
      "Patent Evolution Timeline (2010 -> 2015 -> 2020 -> 2025)",
      "Semantic Technology Clusters & Topic Modeling",
      "Competitor / Assignee Market Share Landscape (CATL, Tesla, Samsung SDI)",
      "Innovation-Gap 2D/3D Density Heatmap"
    ],
    sampleData: {
      topCompetitors: [
        { name: "CATL", patentCount: 142 },
        { name: "Samsung SDI", patentCount: 98 },
        { name: "Tesla Inc", patentCount: 64 },
        { name: "LG Energy Solution", patentCount: 57 }
      ]
    }
  },
  19: {
    id: 19,
    title: "19. AI PATENT DRAFTING MODULE",
    category: "Drafting",
    color: "#92400e",
    badge: "Drafting",
    description: "Assists patent attorneys and inventors in generating structured, legally compliant patent specifications including Title, Abstract, Detailed Description, and Claims.",
    features: [
      "AI Title & Field of the Invention Generator",
      "USPTO/EPO compliant Abstract Generation (<150 words)",
      "Detailed Technical Description & Embodiment Assistance",
      "Independent & Dependent Claim Hierarchy Drafting"
    ],
    sampleData: {
      generatedTitle: "SOLID-STATE ELECTROLYTE COMPRISING MAGNETICALLY ALIGNED GRAPHENE NANO-CHANNELS AND ENERGY STORAGE SYSTEM EMPLOYING THE SAME",
      claimDraftSnippet: "1. A solid-state energy storage device comprising: an anode, a cathode, and an electrolyte interposed between the anode and cathode, wherein the electrolyte comprises..."
    }
  },
  20: {
    id: 20,
    title: "20. FINAL REPORT & DASHBOARD",
    category: "Deliverables",
    color: "#065f46",
    badge: "Final Report",
    description: "Compiles all 20 modules into an interactive executive dashboard and generates an exportable, audit-grade PDF patent novelty and intelligence report.",
    features: [
      "Executive Dashboard with multi-dimensional KPI widgets",
      "Complete Prior-Art Evidence & Feature Concordance Table",
      "Novelty Profile & Innovation Gap Whitespace Map",
      "Downloadable Professional PDF Audit Report"
    ],
    sampleData: {
      reportPages: 24,
      exportFormats: ["PDF (Print Ready)", "JSON Raw Data", "DOCX Claim Draft"],
      status: "Ready for Download"
    }
  }
};

export default function ModuleDetailModal({ moduleId, onClose, onNavigateToModule }) {
  if (!moduleId) return null;
  const mod = MODULE_DEFINITIONS[moduleId];
  if (!mod) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header" style={{ borderLeft: `6px solid ${mod.color}` }}>
          <div>
            <div className="modal-badge" style={{ backgroundColor: `${mod.color}22`, color: mod.color }}>
              {mod.badge} • Step {mod.id} of 20
            </div>
            <h2>{mod.title}</h2>
          </div>
          <button className="modal-close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="modal-body">
          <p className="modal-description">{mod.description}</p>

          <div className="modal-section">
            <h3>Key Capabilities & Architecture</h3>
            <ul className="modal-feature-list">
              {mod.features.map((feat, idx) => (
                <li key={idx}>
                  <span className="feature-check" style={{ color: mod.color }}>✓</span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="modal-section">
            <h3>Active Pipeline Telemetry / Live Data</h3>
            <div className="modal-code-box">
              <pre>{JSON.stringify(mod.sampleData, null, 2)}</pre>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button 
            className="secondary-btn" 
            onClick={() => onNavigateToModule && onNavigateToModule(mod.id === 1 ? 20 : mod.id - 1)}
          >
            ← Previous (Module {mod.id === 1 ? 20 : mod.id - 1})
          </button>
          
          <button className="primary-btn" onClick={onClose}>
            Close Inspector
          </button>

          <button 
            className="secondary-btn" 
            onClick={() => onNavigateToModule && onNavigateToModule(mod.id === 20 ? 1 : mod.id + 1)}
          >
            Next (Module {mod.id === 20 ? 1 : mod.id + 1}) →
          </button>
        </div>
      </div>
    </div>
  );
}
