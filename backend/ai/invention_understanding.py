import re

def understand_invention(text: str):
    sentences = [s.strip() for s in re.split(r"(?<=[.!?])\s+", text) if s.strip()]
    problem_markers = ("problem", "challenge", "issue", "difficulty", "limitation")
    solution_markers = ("solution", "propose", "provides", "method", "system", "apparatus")

    problems = [s for s in sentences if any(k in s.lower() for k in problem_markers)][:5]
    solutions = [s for s in sentences if any(k in s.lower() for k in solution_markers)][:5]

    return {
        "problem": problems,
        "solution": solutions,
        "summary": " ".join(sentences[:5]),
    }
