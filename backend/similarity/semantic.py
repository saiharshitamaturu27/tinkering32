def semantic_similarity(query, documents):
    from ..embeddings.embedder import encode
    import numpy as np
    if not documents:
        return []
    vectors = encode([query] + documents)
    q = vectors[0]
    sims = np.dot(vectors[1:], q)
    return sims.tolist()
