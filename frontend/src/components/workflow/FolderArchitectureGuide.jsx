import React, { useState } from "react";

export const PROJECT_FOLDERS = [
  {
    id: "backend-core",
    path: "backend/",
    title: "Root Backend Application & Server",
    category: "Backend Core",
    categoryColor: "#3b82f6",
    role: "Orchestration & Application Entrypoint",
    workflowStep: "Core Infrastructure",
    description: "Central FastAPI REST server, database connection management, and routing gateway connecting frontend requests to all AI and analysis sub-modules.",
    inputs: [
      "HTTP REST API requests from React frontend",
      "Database credentials and configuration (.env)",
      "CORS headers and client origins (localhost:5173)"
    ],
    outputs: [
      "FastAPI web application listening on http://127.0.0.1:8000",
      "Interactive Swagger documentation at /docs",
      "SQLite database persistence (patent_checker.db)"
    ],
    keyFiles: ["main.py", "database.py", "models.py", "schemas.py"],
    sampleIO: {
      inputSample: "GET /api/patents/sources  |  POST /api/patents/scrape",
      outputSample: '{"status": "ok", "app": "AI Patent Novelty Checker", "version": "1.0.0"}'
    }
  },
  {
    id: "backend-patents",
    path: "backend/patents/",
    title: "Patent Web Scraper & Multi-Registry Aggregator",
    category: "Data Ingestion",
    categoryColor: "#10b981",
    role: "Live Web & Registry Scraping",
    workflowStep: "Module 1 & Data Sources",
    description: "High-efficiency web scraping engine for Google Patents, EPO Espacenet, WIPO PATENTSCOPE, USPTO, and universal web domain URLs (arXiv, tech blogs, corporate whitepapers). Includes connection pooling, in-memory caching, and multi-threaded parallel scraping.",
    inputs: [
      "Patent publication IDs (e.g. US10490852B2, EP3891823A1, WO2023018241)",
      "Patent registry URLs (patents.google.com, espacenet.com, patentscope.wipo.int)",
      "General web domain URLs (arxiv.org, nature.com, tech blogs, product specs)",
      "Timeout and batch URL arrays"
    ],
    outputs: [
      "Unified structured patent dossiers in JSON format",
      "Extracted Title, Abstract, Full Claims (independent & dependent)",
      "Inventors, Assignees, Filing & Publication Dates",
      "CPC/IPC Classifications, Backward & Forward Prior-Art Citations",
      "Performance metadata: latency_ms, cache_hit, domain_source"
    ],
    keyFiles: ["scraper.py", "aggregator.py", "google_patents.py", "epo.py", "wipo.py", "patentsview.py"],
    sampleIO: {
      inputSample: 'POST /api/patents/scrape {"url_or_id": "https://patents.google.com/patent/US10490852B2/en"}',
      outputSample: '{"patent_id": "US10490852B2", "claims_count": 63, "independent_claims_count": 3, "latency_ms": 1}'
    }
  },
  {
    id: "backend-documents",
    path: "backend/documents/",
    title: "Document Ingestion & Multi-Format OCR Parser",
    category: "Data Ingestion",
    categoryColor: "#10b981",
    role: "File Text Extraction & Normalization",
    workflowStep: "Module 1: Document Upload & Parsing",
    description: "Accepts uploaded research papers, patent drafts, and technical PDFs/Word docs. Extracts raw text, performs OCR on embedded images/drawings, cleans whitespace, and splits text into semantic chunks.",
    inputs: [
      "Binary file uploads: .pdf (PyMuPDF / fitz)",
      "Word documents: .docx, .doc (python-docx)",
      "Plain text files: .txt",
      "Scanned diagrams & images: .png, .jpg, .tiff (pytesseract OCR)"
    ],
    outputs: [
      "Cleaned, sanitized UTF-8 text strings without null bytes",
      "Structural segmentation: Background, Summary, Embodiments, Claims",
      "Chunked text blocks ready for vector embedding generation"
    ],
    keyFiles: ["parser.py", "extractor.py", "ocr.py", "chunker.py"],
    sampleIO: {
      inputSample: "File: invention_draft_2026.pdf (binary multipart/form-data)",
      outputSample: '{"filename": "invention_draft_2026.pdf", "text": "A solid-state battery comprising...", "char_count": 14200}'
    }
  },
  {
    id: "backend-ai",
    path: "backend/ai/",
    title: "AI NLP Intelligence & Reasoning Modules",
    category: "AI & NLP",
    categoryColor: "#8b5cf6",
    role: "Technical Understanding & Claims Extraction",
    workflowStep: "Modules 2–5: Technical Semantics & Claims",
    description: "Performs Natural Language Processing to extract core inventive principles. Identifies technical problem-solution statements, breaks down claims into individual limitations, extracts functional technical features, and evaluates novelty differentiation.",
    inputs: [
      "Cleaned invention text strings from uploaded files or scraped URLs",
      "Raw patent claims text blocks",
      "Prior-art patent search results for similarity benchmarking"
    ],
    outputs: [
      "Problem-solution dichotomy breakdown (technical problem vs technical effect)",
      "Extracted technical limitation features list ([F1], [F2], [F3]...)",
      "Hierarchical claim elements (claim number, preamble, limitations, dependencies)",
      "Novelty differentiation score (0–100) and differentiation category"
    ],
    keyFiles: ["invention_understanding.py", "feature_extraction.py", "claim_analysis.py", "novelty.py", "inventive_step.py", "assistant.py"],
    sampleIO: {
      inputSample: 'understand_invention("The battery suffers from dendrite short-circuits. We propose a graphene matrix...")',
      outputSample: '{"problem": ["Dendrite short-circuits"], "solution": ["Graphene matrix"], "features": [{"id": 1, "feature": "..."}]}'
    }
  },
  {
    id: "backend-embeddings",
    path: "backend/embeddings/",
    title: "Dense Vector Search & FAISS Index Engine",
    category: "Vectors & Search",
    categoryColor: "#06b6d4",
    role: "Semantic Embedding Generation & Vector Search",
    workflowStep: "Modules 6–7: Dense Vector Retrieval",
    description: "Converts invention descriptions and technical claims into 384-dimensional dense semantic vector embeddings via SentenceTransformers (all-MiniLM-L6-v2) and executes sub-millisecond similarity queries across thousands of patent vectors via FAISS IndexFlatIP.",
    inputs: [
      "Text passages, patent abstracts, and claim sentences",
      "Query vectors for similarity nearest-neighbor retrieval",
      "Pre-computed patent corpus embedding arrays"
    ],
    outputs: [
      "384-dimensional normalized float32 embedding vectors",
      "In-memory FAISS vector index (IndexFlatIP)",
      "Top-K nearest patent matches with cosine similarity scores and document indices"
    ],
    keyFiles: ["embedder.py", "faiss_engine.py", "vector_store.py"],
    sampleIO: {
      inputSample: 'encode(["Solid-state graphene electrolyte with high transference number"])',
      outputSample: "np.ndarray of shape (1, 384), dtype=float32, normalized L2=1.0"
    }
  },
  {
    id: "backend-analysis",
    path: "backend/analysis/",
    title: "Patentability Scoring & Novelty Gap Matrix Engine",
    category: "Analysis & Scoring",
    categoryColor: "#f59e0b",
    role: "Whitespace Detection & Patentability Evaluation",
    workflowStep: "Modules 8–15: Novelty Gaps & Vulnerability",
    description: "Deep analytical comparison layer comparing user invention limitations against retrieved prior-art patents. Generates feature-by-feature Novelty Gap matrices (Novel White Space vs Disclosed/Anticipated) and computes the weighted 0-100 Patentability Readiness score.",
    inputs: [
      "Extracted technical limitations ([F1], [F2], ...)",
      "Retrieved prior-art patent claims and abstracts",
      "Semantic similarity scores between features and prior art"
    ],
    outputs: [
      "Feature Novelty Gap Matrix (Anticipated, Partial Overlap, Novel White Space)",
      "Weighted Patentability Indicator score (0–100)",
      "Inventive step assessment (Analytical confidence & legal disclaimers)",
      "Prior-art similarity rankings"
    ],
    keyFiles: ["scoring.py", "patentability.py", "prior_art.py", "novelty_gap.py", "inventive_step.py"],
    sampleIO: {
      inputSample: "overall_score(novelty_score=85, feature_scores=[{'similarity': 0.32}, ...])",
      outputSample: '{"overall_indicator": 82, "status": "Novel White Space Identified", "inventive_step": "High"}'
    }
  },
  {
    id: "backend-similarity",
    path: "backend/similarity/",
    title: "Multi-Metric Semantic & Claim Similarity Engine",
    category: "Vectors & Search",
    categoryColor: "#06b6d4",
    role: "Granular Claim & Feature Distance Scoring",
    workflowStep: "Modules 7–9: Granular Similarity Scoring",
    description: "Provides multi-level distance and similarity metrics including cosine semantic similarity, claim-to-claim cross comparisons, feature overlap matrices, and multi-document consistency evaluation.",
    inputs: [
      "Claim text pairs (user claim vs prior-art claim)",
      "Document vectors and feature descriptions"
    ],
    outputs: [
      "Pairwise similarity scores (0.0 to 1.0)",
      "Claim similarity matrix",
      "Multi-document consistency ratios"
    ],
    keyFiles: ["semantic.py", "claim_similarity.py", "feature_similarity.py", "multi_document.py"],
    sampleIO: {
      inputSample: 'claim_similarity(claim_a="...", claim_b="...")',
      outputSample: '{"similarity": 0.42, "overlap_elements": ["anode", "electrolyte"]}'
    }
  },
  {
    id: "backend-api",
    path: "backend/api/",
    title: "FastAPI REST API Route Controllers",
    category: "Backend Core",
    categoryColor: "#3b82f6",
    role: "HTTP Request Handlers & Validation",
    workflowStep: "API Gateway",
    description: "Defines all public REST endpoints consumed by the React web interface. Handles request validation via Pydantic schemas, JWT authentication guards, file upload orchestration, and route modularity.",
    inputs: [
      "Incoming HTTP requests: GET, POST, DELETE",
      "JSON payloads (ScrapeRequest, BatchScrapeRequest, AuthCredentials)",
      "Multipart file data from browser file pickers",
      "JWT Bearer tokens in Authorization headers"
    ],
    outputs: [
      "JSON response envelopes with status codes (200, 201, 400, 404, 502)",
      "Downloadable binary PDF streams for reports",
      "Structured validation error messages (422 Unprocessable Entity)"
    ],
    keyFiles: ["patent_routes.py", "document_routes.py", "analysis_routes.py", "assistant_routes.py", "auth_routes.py", "report_routes.py"],
    sampleIO: {
      inputSample: 'POST /api/patents/batch-scrape {"urls_or_ids": ["US10490852B2", "https://arxiv.org"]}',
      outputSample: '{"count": 2, "total_time_ms": 2840, "concurrency": 2, "results": [...]}'
    }
  },
  {
    id: "backend-auth",
    path: "backend/auth/",
    title: "Authentication & Security Layer",
    category: "Security",
    categoryColor: "#ef4444",
    role: "User Management & JWT Security",
    workflowStep: "Application Security",
    description: "Manages user registration, login sessions, bcrypt password hashing, and issuance/verification of cryptographically signed JSON Web Tokens (JWT). Supports role-based access control (user vs admin).",
    inputs: [
      "Login credentials: username/email and password",
      "Authorization HTTP headers (Bearer <jwt_token>)"
    ],
    outputs: [
      "Cryptographically signed JWT access tokens",
      "Verified User database entities attached to request dependencies",
      "401 Unauthorized exceptions for invalid or expired sessions"
    ],
    keyFiles: ["auth.py", "security.py"],
    sampleIO: {
      inputSample: 'POST /api/auth/login {"username": "inventor", "password": "securepassword"}',
      outputSample: '{"access_token": "eyJhbGciOi...", "token_type": "bearer", "role": "admin"}'
    }
  },
  {
    id: "backend-data",
    path: "backend/data/",
    title: "Local Benchmark Prior-Art Dataset",
    category: "Data Ingestion",
    categoryColor: "#10b981",
    role: "Prior-Art Seed Database",
    workflowStep: "Module 6: Prior-Art Baseline",
    description: "Contains structured benchmark patents across clean energy, machine learning architectures, and robotics. Provides offline seed data for FAISS vector indexing and baseline novelty testing.",
    inputs: [
      "Curated patent records (JSON) containing ID, Title, Abstract, and Claims"
    ],
    outputs: [
      "Initial dataset loaded into memory and vector index during application startup"
    ],
    keyFiles: ["patents.json"],
    sampleIO: {
      inputSample: "patents.json (disk storage)",
      outputSample: '[{"id": "LOCAL-001", "title": "AI based energy optimization system", ...}]'
    }
  },
  {
    id: "backend-reports",
    path: "backend/reports/",
    title: "Executive PDF Report Generator",
    category: "Deliverables",
    categoryColor: "#ec4899",
    role: "Publication & Audit Document Generation",
    workflowStep: "Module 20: Final Audit Deliverable",
    description: "Compiles complete patentability evaluation metrics, novelty gap matrices, cited prior-art references, and AI claim recommendations into a professional, downloadable PDF audit dossier using ReportLab.",
    inputs: [
      "Complete analysis output dictionary: scores, novelty gaps, prior-art citations, claims, inventor info"
    ],
    outputs: [
      "Binary PDF document with executive summary, tables, score badges, and legal disclaimers"
    ],
    keyFiles: ["generator.py"],
    sampleIO: {
      inputSample: "generate_pdf_report(analysis_results, target_stream)",
      outputSample: "PDF Binary Stream (Content-Type: application/pdf; filename=patent_audit.pdf)"
    }
  },
  {
    id: "backend-uploads",
    path: "backend/uploads/",
    title: "Uploaded Document Staging Storage",
    category: "Data Ingestion",
    categoryColor: "#10b981",
    role: "Local File System Cache",
    workflowStep: "Module 1: Document Storage",
    description: "Physical disk folder where uploaded invention PDFs, Word documents, and patent drawings are safely staged during processing.",
    inputs: [
      "Binary file streams uploaded via POST /api/documents/upload"
    ],
    outputs: [
      "Local files on disk referenced by path in the SQLite database"
    ],
    keyFiles: [".gitkeep / uploaded files"],
    sampleIO: {
      inputSample: "Raw multipart byte stream from browser",
      outputSample: "Saved file path: backend/uploads/1727768800_invention.pdf"
    }
  },
  {
    id: "frontend-pages",
    path: "frontend/src/pages/",
    title: "Top-Level Application Page Views",
    category: "Frontend UI",
    categoryColor: "#6366f1",
    role: "User Routing & Layout Orchestration",
    workflowStep: "Interactive Interface",
    description: "React Router page views managing dashboard metrics, invention submission wizards, historical evaluations, report inspection, and the 20-step workflow studio.",
    inputs: [
      "User navigation events and browser URL paths",
      "Authentication tokens from localStorage",
      "API responses from FastAPI backend"
    ],
    outputs: [
      "Rendered interactive views: Dashboard, WorkflowStudio, NewInvention, Analysis, History, Report, Login"
    ],
    keyFiles: ["WorkflowStudio.jsx", "Dashboard.jsx", "NewInvention.jsx", "Analysis.jsx", "History.jsx", "Report.jsx", "Login.jsx"],
    sampleIO: {
      inputSample: "Route: /workflow?invention_id=12",
      outputSample: "Rendered interactive studio with active invention state and multi-tab switcher"
    }
  },
  {
    id: "frontend-components",
    path: "frontend/src/components/workflow/",
    title: "20-Step AI Workflow Interactive Components",
    category: "Frontend UI",
    categoryColor: "#6366f1",
    role: "Data Visualization & User Control Widgets",
    workflowStep: "Modules 1–20 UI",
    description: "High-fidelity visual components powering the interactive 20-step evaluation studio: live web scraper, interactive knowledge graph, radial novelty gauge, claim vulnerability radar, and closed-loop optimizer.",
    inputs: [
      "Scraped patent JSON, invention specifications, user parameter tweaks"
    ],
    outputs: [
      "Interactive SVG node graphs, dynamic radial gauges, editable claims studio, live optimization recalculation"
    ],
    keyFiles: [
      "PatentScraperWidget.jsx",
      "WorkflowMap.jsx",
      "KnowledgeGraph.jsx",
      "NoveltyGauge.jsx",
      "ClaimVulnerabilityChart.jsx",
      "ClosedLoopOptimizer.jsx",
      "PatentLandscape.jsx",
      "DraftingStudio.jsx",
      "ModuleDetailModal.jsx"
    ],
    sampleIO: {
      inputSample: "Scraped patent specification data fed into KnowledgeGraph and NoveltyGauge",
      outputSample: "Interactive node graph rendering technical elements and real-time radial gauge"
    }
  }
];

export default function FolderArchitectureGuide() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [expandedFolderId, setExpandedFolderId] = useState("backend-patents");

  const categories = ["All", "Backend Core", "Data Ingestion", "AI & NLP", "Vectors & Search", "Analysis & Scoring", "Frontend UI"];

  const filteredFolders = PROJECT_FOLDERS.filter((folder) => {
    const matchesCategory = selectedCategory === "All" || folder.category === selectedCategory;
    const matchesSearch =
      folder.path.toLowerCase().includes(searchTerm.toLowerCase()) ||
      folder.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      folder.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      folder.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      folder.inputs.some((i) => i.toLowerCase().includes(searchTerm.toLowerCase())) ||
      folder.outputs.some((o) => o.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="folder-guide-container">
      {/* Top Architecture Banner */}
      <div className="folder-guide-hero">
        <div className="folder-hero-content">
          <div className="folder-hero-badge">
            <span className="live-dot"></span>
            <span>SYSTEM ARCHITECTURE & DIRECTORY BLUEPRINT</span>
          </div>
          <h2>End-to-End Project Directory Guide</h2>
          <p>
            Complete breakdown of every folder in the AI Patent Novelty Checker platform — detailing its architectural
            role, exact inputs, generated outputs, and connected workflow stages.
          </p>

          <div className="flow-strip">
            <div className="flow-step">
              <span className="flow-icon">📥</span>
              <strong>Document / URL</strong>
              <small>backend/patents & documents</small>
            </div>
            <div className="flow-arrow">➔</div>
            <div className="flow-step">
              <span className="flow-icon">🧠</span>
              <strong>AI Extraction</strong>
              <small>backend/ai</small>
            </div>
            <div className="flow-arrow">➔</div>
            <div className="flow-step">
              <span className="flow-icon">⚡</span>
              <strong>FAISS Vectors</strong>
              <small>backend/embeddings</small>
            </div>
            <div className="flow-arrow">➔</div>
            <div className="flow-step">
              <span className="flow-icon">🎯</span>
              <strong>Novelty Gaps</strong>
              <small>backend/analysis</small>
            </div>
            <div className="flow-arrow">➔</div>
            <div className="flow-step">
              <span className="flow-icon">🔄</span>
              <strong>Closed Loop</strong>
              <small>Module 16 & UI</small>
            </div>
            <div className="flow-arrow">➔</div>
            <div className="flow-step">
              <span className="flow-icon">📄</span>
              <strong>PDF Dossier</strong>
              <small>backend/reports</small>
            </div>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="folder-filter-controls">
        <div className="folder-search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="folder-search-input"
            placeholder="Search folders by keyword, input, output, or file..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button className="clear-search-btn" onClick={() => setSearchTerm("")}>
              ✕
            </button>
          )}
        </div>

        <div className="folder-category-pills">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`cat-pill ${selectedCategory === cat ? "active" : ""}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Folders Count */}
      <div className="folders-count-bar">
        <span>Showing <strong>{filteredFolders.length}</strong> of {PROJECT_FOLDERS.length} project folders</span>
      </div>

      {/* Folder Cards Grid */}
      <div className="folder-cards-grid">
        {filteredFolders.map((folder) => {
          const isExpanded = expandedFolderId === folder.id;
          return (
            <div
              key={folder.id}
              className={`folder-card ${isExpanded ? "folder-card-expanded" : ""}`}
              onClick={() => setExpandedFolderId(isExpanded ? null : folder.id)}
            >
              <div className="folder-card-top">
                <div className="folder-title-row">
                  <span className="folder-icon">📁</span>
                  <div className="folder-path-box">
                    <code className="folder-path">{folder.path}</code>
                    <h4 className="folder-name">{folder.title}</h4>
                  </div>
                </div>
                <div className="folder-badges-row">
                  <span
                    className="folder-cat-badge"
                    style={{ backgroundColor: `${folder.categoryColor}20`, color: folder.categoryColor, borderColor: folder.categoryColor }}
                  >
                    {folder.category}
                  </span>
                  <span className="workflow-step-badge">{folder.workflowStep}</span>
                </div>
              </div>

              <p className="folder-description">{folder.description}</p>

              {/* Inputs and Outputs Highlights */}
              <div className="folder-io-grid">
                <div className="io-column io-inputs">
                  <div className="io-header">
                    <span className="io-tag in">INPUTS</span>
                    <small>{folder.inputs.length} parameters / streams</small>
                  </div>
                  <ul className="io-list">
                    {folder.inputs.map((inp, idx) => (
                      <li key={idx}>
                        <span className="bullet-in">➔</span>
                        <span>{inp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="io-column io-outputs">
                  <div className="io-header">
                    <span className="io-tag out">OUTPUTS</span>
                    <small>{folder.outputs.length} deliverables / data structures</small>
                  </div>
                  <ul className="io-list">
                    {folder.outputs.map((out, idx) => (
                      <li key={idx}>
                        <span className="bullet-out">★</span>
                        <span>{out}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Key Files Strip */}
              <div className="folder-files-strip">
                <span className="files-label">Key Files:</span>
                <div className="files-pills-row">
                  {folder.keyFiles.map((file, idx) => (
                    <span key={idx} className="file-pill">
                      📄 {file}
                    </span>
                  ))}
                </div>
              </div>

              {/* Expandable Live Sample IO */}
              {isExpanded && folder.sampleIO && (
                <div className="folder-expanded-sample" onClick={(e) => e.stopPropagation()}>
                  <div className="sample-title">Sample Data Payload Exchange:</div>
                  <div className="sample-code-box">
                    <div className="sample-row">
                      <span className="sample-tag in">INPUT PAYLOAD</span>
                      <code>{folder.sampleIO.inputSample}</code>
                    </div>
                    <div className="sample-row">
                      <span className="sample-tag out">OUTPUT RESULT</span>
                      <code>{folder.sampleIO.outputSample}</code>
                    </div>
                  </div>
                </div>
              )}

              <div className="folder-card-footer">
                <span className="toggle-hint">
                  {isExpanded ? "▲ Collapse Live IO Spec" : "▼ Expand Sample IO Data & Payloads"}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
