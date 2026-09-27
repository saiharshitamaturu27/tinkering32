import re

STOP = {
    "the","and","with","that","this","from","using","into","for","are","was",
    "have","has","which","where","their","there","such","than","then","also",
    "system","method","device","apparatus","invention"
}

def extract_features(text: str, limit: int = 20):
    sentences = [s.strip() for s in re.split(r"(?<=[.!?])\s+", text) if len(s.strip()) > 35]
    features = []
    for s in sentences:
        low = s.lower()
        if any(k in low for k in ["configured", "comprising", "module", "processor", "sensor",
                                  "algorithm", "network", "controller", "memory", "interface",
                                  "detection", "prediction", "optimization", "communication"]):
            features.append(s)
    if not features:
        features = sentences[:limit]
    return [{"id": i + 1, "feature": f} for i, f in enumerate(features[:limit])]

def extract_claims(text: str):
    parts = re.split(r"\bclaim\s+\d+\s*[:.-]?", text, flags=re.I)
    claims = []
    for part in parts[1:]:
        s = part.strip()
        if s:
            claims.append(s[:1200])
    return claims[:30]
