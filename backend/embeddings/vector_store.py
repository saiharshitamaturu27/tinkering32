from pathlib import Path
import json

STORE = Path(__file__).resolve().parent.parent / "data" / "vector_store.json"

def save_metadata(items):
    STORE.parent.mkdir(parents=True, exist_ok=True)
    STORE.write_text(json.dumps(items, indent=2), encoding="utf-8")

def load_metadata():
    if not STORE.exists():
        return []
    return json.loads(STORE.read_text(encoding="utf-8"))
