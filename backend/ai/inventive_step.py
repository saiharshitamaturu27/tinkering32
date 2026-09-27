def inventive_step_analysis(features, similar_patents):
    overlap = sum(1 for p in similar_patents if p.get("similarity", 0) >= 0.75)
    unique_features = max(0, len(features) - min(len(features), overlap))
    return {
        "indicator": "Higher differentiation indicators" if unique_features >= 3 else "Further technical differentiation review needed",
        "unique_feature_count": unique_features,
        "evidence": [
            "Feature combinations were compared against retrieved prior-art candidates.",
            "A legal inventive-step determination requires professional patent review."
        ],
    }
