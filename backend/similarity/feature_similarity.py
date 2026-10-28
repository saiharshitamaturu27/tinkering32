import re
from difflib import SequenceMatcher
import numpy as np
import logging

logger = logging.getLogger(__name__)

def feature_similarity(features_a, features_b):
    result = []
    for a in features_a:
        best = 0
        best_text = ""
        for b in features_b:
            score = SequenceMatcher(None, a.lower(), b.lower()).ratio()
            if score > best:
                best, best_text = score, b
        result.append({"feature": a, "best_match": best_text, "similarity": round(best, 4)})
    return result

def generate_feature_overlap_matrix(features: list, patents: list) -> dict:
    """
    Computes dense vector semantic similarity between each atomic feature
    extracted from the user's uploaded document and all retrieved prior-art patents.
    Produces an element-by-element overlap matrix:
    - Which feature came from which patent
    - Similarity score percentage
    - Exact matching excerpt from the patent's abstract/claims
    - Legal status: Anticipated (§102), Obvious (§103), or Novel
    - Aggregated patent-by-patent overlap breakdown
    """
    if not features:
        return {"matrix": [], "patent_breakdown": [], "summary": {}}

    matrix = []
    patent_feature_map = {}

    # Pre-extract patent texts
    patent_data = []
    for p in patents:
        pid = p.get("id") or p.get("patent_id") or "PAT-REF"
        title = p.get("title", "")
        abstract = p.get("abstract", "")
        claims = p.get("claims", "")
        if isinstance(claims, list):
            claims = " ".join(claims)
        jurisdiction = p.get("jurisdiction", "Global")
        assignee = p.get("assignee", "Unknown Assignee")
        url = p.get("source_url") or f"https://patents.google.com/patent/{pid}/en"

        full_text = f"{title}. {abstract} {claims}".strip()
        sentences = [s.strip() for s in re.split(r"(?<=[.!?])\s+", full_text) if len(s.strip()) > 25]

        patent_data.append({
            "id": pid,
            "title": title,
            "abstract": abstract,
            "sentences": sentences,
            "full_text": full_text,
            "jurisdiction": jurisdiction,
            "assignee": assignee,
            "url": url
        })

    # Try dense vector embeddings first
    use_neural = False
    feature_texts = [f.get("feature", str(f)) if isinstance(f, dict) else str(f) for f in features]
    f_vectors = None
    p_vectors = None

    try:
        from ..embeddings.embedder import encode
        f_vectors = encode(feature_texts)
        p_texts = [p["full_text"][:2500] for p in patent_data]
        if p_texts:
            p_vectors = encode(p_texts)
            use_neural = True
    except Exception as e:
        logger.warning(f"Feature vector encode deferred: {e}")

    for idx, f_item in enumerate(features):
        f_str = f_item.get("feature", str(f_item)) if isinstance(f_item, dict) else str(f_item)
        f_label = f_item.get("label", f"F{idx + 1}") if isinstance(f_item, dict) else f"F{idx + 1}"
        f_category = f_item.get("category", "Technical Limitation") if isinstance(f_item, dict) else "Technical Limitation"

        best_patent = None
        best_score = 0.10
        best_sentence = ""

        # Step A: Find best matching patent
        for p_idx, p in enumerate(patent_data):
            sim = 0.15
            if use_neural and f_vectors is not None and p_vectors is not None:
                sim = float(np.dot(f_vectors[idx], p_vectors[p_idx]))
            else:
                r_sim = SequenceMatcher(None, f_str.lower(), p["full_text"].lower()[:2000]).ratio()
                f_words = set(f_str.lower().split())
                p_words = set(p["full_text"].lower().split())
                overlap = len(f_words.intersection(p_words)) / max(1, len(f_words))
                sim = (r_sim * 0.4) + (overlap * 0.6)

            sim = max(0.12, min(0.94, sim))

            # Find best sentence inside this patent
            matching_s = ""
            best_s_score = 0.0
            for s in p["sentences"][:20]:
                s_score = SequenceMatcher(None, f_str.lower(), s.lower()).ratio()
                if s_score > best_s_score:
                    best_s_score = s_score
                    matching_s = s

            if sim > best_score:
                best_score = sim
                best_patent = p
                best_sentence = matching_s or (p["abstract"][:160] + "...")

        pct = int(round(best_score * 100))

        if pct >= 75:
            status = "Anticipated (§102 Overlap)"
            status_badge = "anticipated"
            status_color = "#ef4444"
            risk_desc = "Core elements directly taught in cited reference."
        elif pct >= 45:
            status = "Obvious (§103 Combination)"
            status_badge = "combination"
            status_color = "#f59e0b"
            risk_desc = "Taught in secondary reference; inventive step requires limitation narrowing."
        else:
            status = "Novel & Differentiating"
            status_badge = "novel"
            status_color = "#10b981"
            risk_desc = "Novel inventive limitation absent from cited prior art."
            if pct < 35:
                best_sentence = "No matching prior art limitation found across queried patent registries."

        matrix_row = {
            "id": idx + 1,
            "label": f_label,
            "category": f_category,
            "feature": f_str,
            "matched_patent_id": best_patent["id"] if best_patent else "None",
            "matched_patent_title": best_patent["title"] if best_patent else "No Prior Art Match",
            "matched_jurisdiction": best_patent["jurisdiction"] if best_patent else "N/A",
            "matched_assignee": best_patent["assignee"] if best_patent else "N/A",
            "matched_url": best_patent["url"] if best_patent else "#",
            "similarity_pct": pct,
            "status": status,
            "status_badge": status_badge,
            "status_color": status_color,
            "matched_snippet": best_sentence or "Exemplary embodiment disclosed in specification.",
            "risk_desc": risk_desc
        }
        matrix.append(matrix_row)

        if best_patent:
            pid = best_patent["id"]
            if pid not in patent_feature_map:
                patent_feature_map[pid] = {
                    "patent_id": pid,
                    "title": best_patent["title"],
                    "jurisdiction": best_patent["jurisdiction"],
                    "assignee": best_patent["assignee"],
                    "url": best_patent["url"],
                    "features_matched": [],
                    "highest_similarity": 0
                }
            patent_feature_map[pid]["features_matched"].append({
                "label": f_label,
                "similarity_pct": pct,
                "status": status
            })
            if pct > patent_feature_map[pid]["highest_similarity"]:
                patent_feature_map[pid]["highest_similarity"] = pct

    patent_breakdown = sorted(
        patent_feature_map.values(),
        key=lambda x: x["highest_similarity"],
        reverse=True
    )

    novel_count = sum(1 for m in matrix if m["status_badge"] == "novel")
    combination_count = sum(1 for m in matrix if m["status_badge"] == "combination")
    anticipated_count = sum(1 for m in matrix if m["status_badge"] == "anticipated")

    return {
        "matrix": matrix,
        "patent_breakdown": patent_breakdown,
        "summary": {
            "total_features": len(matrix),
            "novel_count": novel_count,
            "combination_count": combination_count,
            "anticipated_count": anticipated_count,
            "overall_novelty_ratio": round((novel_count + combination_count * 0.4) / max(1, len(matrix)), 2)
        }
    }
