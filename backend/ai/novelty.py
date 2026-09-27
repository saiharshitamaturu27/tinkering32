def novelty_analysis(similar_patents, features):
    if not features:
        return {"score": 0, "level": "Insufficient data"}
    max_sim = max([p.get("similarity", 0) for p in similar_patents], default=0)
    score = round(max(0, min(100, (1 - max_sim) * 100)))
    level = "Higher differentiation" if score >= 70 else "Moderate differentiation" if score >= 40 else "High prior-art overlap"
    return {"score": score, "level": level, "max_similarity": round(max_sim * 100, 2)}
