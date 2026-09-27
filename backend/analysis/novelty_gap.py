def detect_gaps(features, similar_patents):
    existing = []
    for p in similar_patents:
        if p["similarity"] >= 0.70:
            existing.append(p["title"])
    return {
        "existing_technology": existing,
        "missing_or_differentiating_features": [
            f["feature"] for f in features[:10]
            if all(f["feature"].lower() not in p.get("abstract","").lower() for p in similar_patents[:3])
        ]
    }
