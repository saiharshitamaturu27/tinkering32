def assessment(novelty, inventive_step):
    return {
        "novelty_indicator": novelty.get("score", 0),
        "inventive_step_indicator": "Higher" if inventive_step.get("unique_feature_count", 0) >= 3 else "Requires review",
        "confidence": "Analytical",
        "disclaimer": "This is an AI-assisted research indicator and not legal advice or a legal patentability determination."
    }
