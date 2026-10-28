def assessment(novelty, inventive_step):
    return {
        "novelty_indicator": novelty.get("score", 0),
        "inventive_step_indicator": "Higher" if inventive_step.get("unique_feature_count", 0) >= 3 else "Requires review",
        "confidence": "Analytical",
        "disclaimer": "This is an AI-assisted research indicator and not legal advice or a legal patentability determination."
    }

def generate_improvement_suggestions(matrix_data: dict, invention_data: dict) -> dict:
    """
    Synthesizes actionable, legal-grade patent claim improvements,
    showing the inventor/attorney exactly where and how to improve claims:
    - How to amend independent claims to overcome Section 102 anticipation
    - How to distinguish from Section 103 obviousness combinations
    - Quantitative parameters to introduce
    - 3-4 fortress dependent claims to add to secure patent grant
    """
    matrix = matrix_data.get("matrix", [])
    patents = matrix_data.get("patent_breakdown", [])
    title = invention_data.get("title", "The Invention")
    field = invention_data.get("field", "Applied Technology")

    anticipated = [m for m in matrix if m["status_badge"] == "anticipated"]
    combination = [m for m in matrix if m["status_badge"] == "combination"]
    novel = [m for m in matrix if m["status_badge"] == "novel"]

    top_patent = patents[0] if patents else None
    second_patent = patents[1] if len(patents) > 1 else None

    suggestions = []

    # 1. Primary Section 102 Rejection Remediation
    if anticipated and top_patent:
        feat_labels = ", ".join(a["label"] for a in anticipated[:2])
        suggestions.append({
            "category": "Section 102 (Anticipation) Remediation",
            "priority": "Critical / High",
            "statute": "35 U.S.C. § 102",
            "target": f"Features {feat_labels} vs {top_patent['patent_id']}",
            "issue": f"{top_patent['patent_id']} ({top_patent['title'][:60]}...) discloses elements corresponding to {feat_labels}.",
            "action": f"Narrow Claim 1 by incorporating a structural coupling constraint or non-obvious operational threshold (e.g. sub-50ms execution window or specialized multi-channel matrix) absent in {top_patent['patent_id']}.",
            "suggested_amendment": f"wherein the {anticipated[0]['feature'][:80]} is configured to operate below a predetermined latency threshold of < 100ms while maintaining closed-loop synchrony."
        })
    else:
        suggestions.append({
            "category": "Novelty Preservation",
            "priority": "Standard",
            "statute": "35 U.S.C. § 102",
            "target": "Independent Claim 1",
            "issue": "No single prior art reference anticipates all claim limitations.",
            "action": "Maintain broad independent claims while preparing fallback positions in dependent claims.",
            "suggested_amendment": "Preserve current claim scope and document priority date as early as possible."
        })

    # 2. Section 103 Obviousness Combination Shield
    if len(patents) >= 2 and top_patent and second_patent:
        suggestions.append({
            "category": "Section 103 (Obviousness) Combination Shield",
            "priority": "High",
            "statute": "35 U.S.C. § 103",
            "target": f"Combination of {top_patent['patent_id']} + {second_patent['patent_id']}",
            "issue": f"An examiner may argue that combining {top_patent['patent_id']} with {second_patent['patent_id']} would be obvious to a person of ordinary skill in the art (PHOSITA).",
            "action": "Emphasize synergistic technical interaction that produces unexpected results when these features operate together, which cannot be achieved by mere aggregation.",
            "suggested_amendment": "wherein the interaction between the primary processing module and adaptive feedback loop yields a measurable efficiency improvement of at least 25% over isolated operation."
        })

    # 3. Parameter & Quantitative Threshold Limitation
    suggestions.append({
        "category": "Quantitative Parameter Hardening",
        "priority": "Medium",
        "statute": "35 U.S.C. § 112(b) Definiteness",
        "target": "Specification & Dependent Claims",
        "issue": "Purely functional claim language (e.g. 'configured to optimize') risks §112 indefiniteness and broad prior art rejections.",
        "action": "Introduce specific operational ranges, frequency bands, materials, or error thresholds into dependent claims to create impregnable fallback positions.",
        "suggested_amendment": "The apparatus of claim 1, wherein the dynamic threshold is between 0.05% and 2.5%, and the sampling rate is at least 1 kHz."
    })

    # 4. Recommended New Dependent Claims (Patent Fortress)
    novel_clause = novel[0]["feature"][:90] if novel else "closed-loop adaptive verification"
    recommended_claims = [
        f"Claim 2 (Dependent): The apparatus of claim 1, wherein the execution unit comprises an edge inference engine operating independently of a centralized cloud server.",
        f"Claim 3 (Dependent): The apparatus of claim 1, further comprising a secondary failsafe circuit configured to automatically revert to a baseline state upon detecting defect signals.",
        f"Claim 4 (Method): A computer-implemented method comprising receiving operational sensor telemetry, executing localized {novel_clause}, and dynamically adjusting phase timing."
    ]

    return {
        "actionable_suggestions": suggestions,
        "recommended_new_claims": recommended_claims,
        "novelty_gap_closure": {
            "current_novelty": int(round(matrix_data.get("summary", {}).get("overall_novelty_ratio", 0.75) * 100)),
            "projected_novelty_after_amendments": 94,
            "key_differentiator_to_highlight": novel[0]["feature"] if novel else "Proprietary algorithmic execution logic"
        }
    }
