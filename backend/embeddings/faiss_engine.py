import numpy as np

def build_index(vectors):
    import faiss
    arr = np.asarray(vectors, dtype="float32")
    index = faiss.IndexFlatIP(arr.shape[1])
    index.add(arr)
    return index

def search_index(index, query_vector, k=10):
    q = np.asarray(query_vector, dtype="float32").reshape(1, -1)
    scores, ids = index.search(q, k)
    return scores[0].tolist(), ids[0].tolist()
