from .extractor import extract_text, clean_text

def parse_document(path: str) -> str:
    return clean_text(extract_text(path))
