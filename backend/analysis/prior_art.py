import json
from pathlib import Path
from ..similarity.semantic import semantic_similarity

DATA = Path(__file__).resolve().parent.parent / "data" / "patents.json"

def load_local_patents():
    return json.loads(DATA.read_text(encoding="utf-8"))

def search_local_prior_art(query: str, limit: int = 10):
    patents = load_local_patents()
    docs = [p["title"] + ". " + p["abstract"] + " " + p.get("claims", "") for p in patents]
    try:
        sims = semantic_similarity(query, docs)
    except Exception:
        # Lightweight fallback if sentence-transformers is unavailable.
        from difflib import SequenceMatcher
        sims = [SequenceMatcher(None, query.lower(), d.lower()).ratio() for d in docs]

    results = []
    for patent, score in zip(patents, sims):
        item = dict(patent)
        item["similarity"] = max(0.0, min(1.0, float(score)))
        results.append(item)
    return sorted(results, key=lambda x: x["similarity"], reverse=True)[:limit]
