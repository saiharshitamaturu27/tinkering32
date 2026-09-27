def analyze_claims(claims):
    return [
        {
            "claim_number": i + 1,
            "text": c,
            "elements": [x.strip() for x in c.replace(";", ",").split(",") if x.strip()][:12],
        }
        for i, c in enumerate(claims)
    ]
