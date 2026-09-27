from pathlib import Path
import re

def extract_text(path: str) -> str:
    p = Path(path)
    ext = p.suffix.lower()

    if ext == ".pdf":
        import fitz
        doc = fitz.open(path)
        return "\n".join(page.get_text() for page in doc)

    if ext in {".docx", ".doc"}:
        from docx import Document
        doc = Document(path)
        return "\n".join(paragraph.text for paragraph in doc.paragraphs)

    if ext == ".txt":
        return p.read_text(encoding="utf-8", errors="ignore")

    if ext in {".png", ".jpg", ".jpeg", ".bmp", ".tiff", ".webp"}:
        from PIL import Image
        import pytesseract
        return pytesseract.image_to_string(Image.open(path))

    raise ValueError(f"Unsupported file type: {ext}")

def clean_text(text: str) -> str:
    text = text.replace("\x00", " ")
    text = re.sub(r"\s+", " ", text)
    return text.strip()
