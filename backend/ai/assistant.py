def answer_question(question, analysis):
    q = question.lower()
    if "similar" in q or "patent" in q:
        patents = analysis.get("similar_patents", [])[:5]
        if not patents:
            return "No patent candidates are available yet. Run the analysis first."
        return "The closest retrieved candidates are: " + "; ".join(
            f"{p.get('title','Untitled')} ({p.get('similarity',0)*100:.1f}%)" for p in patents
        )
    if "feature" in q:
        return f"{len(analysis.get('features', []))} technical features were extracted from the submitted documents."
    if "novel" in q:
        n = analysis.get("novelty", {})
        return f"The current analytical differentiation score is {n.get('score','--')}/100. This is an AI-assisted indicator, not a legal conclusion."
    if "claim" in q:
        return f"{len(analysis.get('claims', []))} claims were detected for analysis."
    return "I can explain the extracted features, similar patents, semantic similarity, claims, novelty indicators, prior-art evidence, and report results from the current analysis."
