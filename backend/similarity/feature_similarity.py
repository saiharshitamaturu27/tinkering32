from difflib import SequenceMatcher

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
