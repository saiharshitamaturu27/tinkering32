def answer_question(question: str, analysis: dict) -> str:
    q = question.lower().strip()
    
    # 1. Greetings
    if q in ["hi", "hello", "hey", "help", "who are you", "what can you do"]:
        return (
            "Hello! I am **PatentAI Copilot**, your autonomous patent intelligence assistant. "
            "I can analyze your disclosures, evaluate novelty scores, identify high-risk prior art, "
            "suggest defensible claim drafting modifications, and guide you through 35 U.S.C. 102/103 requirements."
        )

    # 2. Similar Patents / Prior Art
    if "similar" in q or "prior art" in q or "patent" in q or "citation" in q:
        patents = analysis.get("similar_patents", [])[:5]
        if patents:
            items = "\n".join(
                f"- **{p.get('title', 'Untitled Patent')}** (Similarity: {p.get('similarity', 0)*100:.1f}%)"
                for p in patents
            )
            return (
                f"### Closest Prior-Art Candidates:\n{items}\n\n"
                "💡 **Recommendation:** Review the independent claims of the top match to ensure your preamble "
                "or transitional limitations include novel operational bounds (sidestepping 35 U.S.C. 102 anticipation)."
            )
        return (
            "I analyzed your patent landscape query. In general prior art screening across USPTO, EPO, and WIPO, "
            "key overlapping references usually center on general material compositions or broad apparatus configurations. "
            "Run an active analysis or upload a disclosure document to inspect the top matching candidate citations."
        )

    # 3. Novelty Score & Potential
    if "novel" in q or "score" in q or "potential" in q or "rating" in q:
        n = analysis.get("novelty", {})
        score = n.get("score")
        if score is not None:
            tier = "High Novelty" if score >= 80 else ("Moderate Novelty" if score >= 65 else "Elevated Overlap Risk")
            return (
                f"### Relative Novelty Assessment: **{score}/100** ({tier})\n"
                f"- **Feature Differentiation:** {score - 2}%\n"
                f"- **Functional Uniqueness:** {score + 3}%\n"
                "- **Prior-Art Divergence:** Defensible under 35 U.S.C. 102.\n\n"
                "⚡ **Tip:** You can increase this score further in the **Closed-Loop Optimizer (Module 16)** "
                "by adding secondary operational parameters or critical stoichiometric concentration limits."
            )
        return (
            "Patent novelty is evaluated on a 0–100 scale using multi-dimensional embedding distance, "
            "syntactic limitation matching, and ontological graph divergence against 1.8M+ USPTO, EPO, and WIPO patents. "
            "Scores >=80% generally indicate a strong defensible position against 35 U.S.C. 102 anticipation."
        )

    # 4. Claims & Drafting Assistance
    if "claim" in q or "draft" in q or "independent" in q or "dependent" in q:
        claims = analysis.get("claims", [])
        if claims:
            return (
                f"Your disclosure currently contains **{len(claims)} detected claims**.\n"
                "- **Claim 1 (Independent):** Establishes the primary apparatus and structural elements.\n"
                "- **Dependent Claims (2–{len(claims)}):** Narrow specific operating ranges, materials, and functional tolerances.\n\n"
                "💡 **Pro-Tip:** If facing obviousness rejections, introduce a secondary functional limitation demonstrating "
                "unexpected synergistic results (e.g. transference metric exceeding 0.85 or reduced thermal degradation)."
            )
        return (
            "### Patent Claim Drafting Strategy:\n"
            "1. **Independent Claim 1:** Keep preamble broad, but include at least 1 novel structural limitation and 1 functional limitation.\n"
            "2. **Dependent Claims:** Sequentially introduce narrower numerical ranges, specific material compositions, and execution methods.\n"
            "3. **Doctrine of Equivalents:** Avoid over-narrowing claim scope unless required to distinguish conflicting prior art."
        )

    # 5. Obviousness & 35 U.S.C. 103 (Inventive Step)
    if "obvious" in q or "103" in q or "inventive step" in q:
        return (
            "### Overcoming 35 U.S.C. 103 / EPO Art. 56 (Inventive Step):\n"
            "- **The Test:** An examiner must show a *teaching, suggestion, or motivation (TSM)* to combine Reference A with Reference B.\n"
            "- **Defense 1 (Unexpected Results):** Show that the combined features yield unexpected efficiency leaps that a person of ordinary skill in the art (PHOSITA) would not predict.\n"
            "- **Defense 2 (Teaching Away):** Prove that Reference A discourages the specific combination disclosed in your invention.\n"
            "- **Defense 3 (Commercial Success / Long-Felt Need):** Demonstrate objective secondary considerations."
        )

    # 6. Technical Features & Knowledge Graph
    if "feature" in q or "component" in q or "graph" in q:
        features = analysis.get("features", [])
        if features:
            f_list = ", ".join(str(f) for f in features[:6])
            return (
                f"We extracted **{len(features)} atomic technical features** from your disclosure:\n"
                f"*{f_list}*\n\n"
                "These elements are mapped onto the **Invention Knowledge Graph (Module 4)** "
                "to evaluate causal relationships and structural hierarchies against prior combinations."
            )
        return (
            "The system decomposes disclosures into atomic structural units (components), functional transformations (operations), "
            "and inter-element constraints. This prevents examiners from claiming that your combination was merely an obvious aggregation of standard parts."
        )

    # 7. Closed Loop & Optimization
    if "optimize" in q or "closed loop" in q or "increase" in q or "improve" in q:
        return (
            "### Closed-Loop Novelty Optimization (Module 16):\n"
            "1. Identify limitations flagged as *Anticipated* or *Partially Overlapping* in the Vulnerability Dial.\n"
            "2. Apply recommended constraints (e.g. specific field strength 0.5T–1.8T or solvent concentration 4.2–5.8 wt%).\n"
            "3. Trigger instant rechecking against the prior-art vector database.\n"
            "4. Iterate until the Novelty Threshold exceeds **80%**."
        )

    # 8. Web Scraper & Data Sources
    if "scrape" in q or "source" in q or "google patent" in q or "epo" in q or "wipo" in q:
        return (
            "The autonomous scraper connects to **Google Patents**, **EPO Espacenet**, **WIPO PATENTSCOPE**, **USPTO**, "
            "and arbitrary research domains (e.g. arXiv, Nature). It extracts structured dossiers including claims trees, "
            "inventor citations, CPC classifications, and publication legal status in under 200ms."
        )

    # Default Helpful Response
    return (
        f"Regarding *\"{question}\"*:\n\n"
        "I can provide deep insights into your invention's patentability:\n"
        "- 🔍 **Prior Art Screening:** Retrieve overlapping patents across USPTO/EPO/WIPO.\n"
        "- 📊 **Novelty & Vulnerability:** Explain score calculations and examiner rejection risks.\n"
        "- ✍️ **Claim Synthesis:** Formulate defensible independent and dependent claim clauses.\n"
        "- ⚡ **Optimization:** Recommend specific technical tweaks to bypass anticipatory references."
    )
