from .extractor import extract_text, clean_text, extract_patent_fields

def parse_document(path: str) -> str:
    return clean_text(extract_text(path))

def parse_document_structured(path: str, filename: str = "") -> dict:
    raw = extract_text(path)
    cleaned = clean_text(raw)
    fields = extract_patent_fields(cleaned, filename or path)
    fields["raw_characters"] = len(cleaned)
    fields["raw_text"] = cleaned[:4000]
    return fields
