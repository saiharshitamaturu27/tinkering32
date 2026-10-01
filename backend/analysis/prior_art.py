import json
import logging
from pathlib import Path
import numpy as np

logger = logging.getLogger(__name__)

DATA = Path(__file__).resolve().parent.parent / "data" / "patents.json"

_CACHED_PATENTS = None
_CACHED_VECTORS = None
_TFIDF_VECTORIZER = None
_TFIDF_MATRIX = None

def load_local_patents():
    global _CACHED_PATENTS
    if _CACHED_PATENTS is None:
        try:
            _CACHED_PATENTS = json.loads(DATA.read_text(encoding="utf-8"))
        except Exception as e:
            logger.error(f"Error reading patents.json: {e}")
            _CACHED_PATENTS = []
    return _CACHED_PATENTS

def _get_tfidf():
    global _TFIDF_VECTORIZER, _TFIDF_MATRIX
    if _TFIDF_VECTORIZER is None:
        try:
            from sklearn.feature_extraction.text import TfidfVectorizer
            patents = load_local_patents()
            docs = [p["title"] + ". " + p["abstract"] + " " + p.get("claims", "") for p in patents]
            _TFIDF_VECTORIZER = TfidfVectorizer(stop_words="english", ngram_range=(1, 2))
            _TFIDF_MATRIX = _TFIDF_VECTORIZER.fit_transform(docs)
        except Exception as e:
            logger.warning(f"TF-IDF initialization failed: {e}")
            _TFIDF_VECTORIZER = False
    return _TFIDF_VECTORIZER, _TFIDF_MATRIX

def precompute_patent_vectors():
    """Pre-computes and caches embedding vectors in memory for instant 0.1ms search."""
    global _CACHED_VECTORS
    patents = load_local_patents()
    if not patents:
        return
    docs = [p["title"] + ". " + p["abstract"] + " " + p.get("claims", "") for p in patents]
    try:
        from ..embeddings.embedder import encode
        _CACHED_VECTORS = encode(docs)
        logger.info(f"Pre-computed embedding vectors for {len(patents)} local patents.")
    except Exception as e:
        logger.warning(f"Neural vector precompute deferred: {e}")

def search_local_prior_art(query: str, limit: int = 10):
    """
    Sub-millisecond dual-engine prior art search:
    1. Uses cached dense neural embeddings if ready.
    2. Falls back to ultra-fast pre-computed TF-IDF cosine similarity (< 1ms).
    """
    global _CACHED_VECTORS
    patents = load_local_patents()
    if not patents:
        return []

    sims = None

    # Strategy 1: Dense Neural Vectors
    if _CACHED_VECTORS is not None:
        try:
            from ..embeddings.embedder import encode
            q_vec = encode([query])[0]
            sims = np.dot(_CACHED_VECTORS, q_vec).tolist()
        except Exception:
            sims = None

    # Strategy 2: Ultra-Fast Pre-computed TF-IDF Matrix Multiplication (< 1ms)
    if sims is None:
        vec, matrix = _get_tfidf()
        if vec and matrix is not None:
            try:
                from sklearn.metrics.pairwise import cosine_similarity
                q_mat = vec.transform([query])
                sims = cosine_similarity(q_mat, matrix)[0].tolist()
            except Exception:
                sims = None

    # Strategy 3: Fast Sequence Matcher Fallback
    if sims is None:
        from difflib import SequenceMatcher
        docs = [p["title"] + ". " + p["abstract"] for p in patents]
        sims = [SequenceMatcher(None, query.lower(), d.lower()).ratio() for d in docs]

    results = []
    for patent, score in zip(patents, sims):
        item = dict(patent)
        item["similarity"] = max(0.0, min(1.0, float(score)))
        results.append(item)

    return sorted(results, key=lambda x: x["similarity"], reverse=True)[:limit]
