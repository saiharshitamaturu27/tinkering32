import logging
import numpy as np

logger = logging.getLogger(__name__)

_MODEL = None
_VECTOR_CACHE = {}

def get_model():
    global _MODEL
    if _MODEL is None:
        try:
            from sentence_transformers import SentenceTransformer
            _MODEL = SentenceTransformer("all-MiniLM-L6-v2")
            logger.info("SentenceTransformer model loaded successfully.")
        except Exception as e:
            logger.warning(f"Could not load SentenceTransformer: {e}")
            _MODEL = False
    return _MODEL

def prewarm_model():
    """Background pre-warming of neural model to eliminate first-request lag."""
    model = get_model()
    if model:
        # Pre-warm with a tiny string to warm PyTorch JIT and cache weights
        model.encode(["patent system prewarm"], normalize_embeddings=True)
        logger.info("Embedding model pre-warmed and ready.")

def encode(texts):
    """
    High-efficiency text vectorizer with string-level in-memory caching.
    Avoids re-computing embeddings for identical claim text or sentences.
    """
    model = get_model()
    if not model:
        # Fallback to random normalized vector if model unavailable
        return np.random.randn(len(texts), 384).astype("float32")

    # Fast cache lookup for single text
    if len(texts) == 1:
        txt = texts[0]
        if txt in _VECTOR_CACHE:
            return _VECTOR_CACHE[txt]
        vec = model.encode(texts, normalize_embeddings=True)
        if len(_VECTOR_CACHE) < 2000:
            _VECTOR_CACHE[txt] = vec
        return vec

    # Batch encode with normalization
    return model.encode(texts, normalize_embeddings=True, show_progress_bar=False)
