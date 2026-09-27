from .semantic import semantic_similarity

def compare_documents(documents):
    texts = [d["text"] for d in documents]
    labels = [d["filename"] for d in documents]
    if len(texts) < 2:
        return []
    base = texts[0]
    sims = semantic_similarity(base, texts[1:])
    return [
        {"document": labels[i + 1], "similarity": round(float(sims[i]), 4)}
        for i in range(len(sims))
    ]
