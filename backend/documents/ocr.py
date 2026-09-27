from PIL import Image
import pytesseract

def image_to_text(path: str) -> str:
    return pytesseract.image_to_string(Image.open(path))
