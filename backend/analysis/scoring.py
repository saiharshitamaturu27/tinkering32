def overall_score(novelty_score, feature_scores):
    feature_avg = (sum(x["similarity"] for x in feature_scores) / len(feature_scores)) if feature_scores else 0
    return round(max(0, min(100, 0.65 * novelty_score + 0.35 * (1 - feature_avg) * 100)))
