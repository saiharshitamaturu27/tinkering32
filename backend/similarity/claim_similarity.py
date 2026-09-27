from difflib import SequenceMatcher

def claim_similarity(claims_a, claims_b):
    return [
        {
            "claim": a,
            "best_match": max(claims_b, key=lambda b: SequenceMatcher(None, a.lower(), b.lower()).ratio(), default=""),
            "similarity": max([SequenceMatcher(None, a.lower(), b.lower()).ratio() for b in claims_b], default=0),
        }
        for a in claims_a
    ]
