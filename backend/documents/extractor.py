import os
from pathlib import Path
import re
import json
import csv
import io
import logging

logger = logging.getLogger(__name__)

def extract_text(path: str) -> str:
    """
    Universal multi-format document parser.
    Supports PDF, DOCX, DOC, TXT, MD, JSON, CSV, TSV, HTML, XML, RTF, images (OCR),
    and robust binary-text fallback for arbitrary file formats.
    """
    p = Path(path)
    ext = p.suffix.lower()

    # 1. PDF Documents
    if ext == ".pdf":
        try:
            import fitz  # PyMuPDF
            doc = fitz.open(path)
            pages = []
            for page in doc:
                text = page.get_text()
                if text:
                    pages.append(text)
            if pages:
                return "\n\n".join(pages)
        except Exception as e:
            logger.warning(f"PyMuPDF extraction failed for {path}: {e}")

    # 2. Microsoft Word (.docx / .doc)
    if ext in {".docx", ".doc"}:
        try:
            from docx import Document
            doc = Document(path)
            paragraphs = [p.text for p in doc.paragraphs if p.text.strip()]
            for table in doc.tables:
                for row in table.rows:
                    row_text = " | ".join(cell.text.strip() for cell in row.cells if cell.text.strip())
                    if row_text:
                        paragraphs.append(row_text)
            if paragraphs:
                return "\n\n".join(paragraphs)
        except Exception as e:
            logger.warning(f"Word docx extraction failed for {path}: {e}")
            # Try raw zipxml fallback if .docx
            try:
                import zipfile
                import xml.etree.ElementTree as ET
                with zipfile.ZipFile(path) as z:
                    xml_content = z.read("word/document.xml")
                    tree = ET.fromstring(xml_content)
                    texts = [node.text for node in tree.iter() if node.text]
                    return " ".join(texts)
            except Exception:
                pass

    # 3. Plain Text, Markdown & Config Formats
    if ext in {".txt", ".md", ".markdown", ".rst", ".log", ".yaml", ".yml"}:
        try:
            return p.read_text(encoding="utf-8", errors="ignore")
        except Exception:
            try:
                return p.read_text(encoding="latin-1", errors="ignore")
            except Exception:
                pass

    # 4. JSON Patent Dossiers & Structured Files
    if ext == ".json":
        try:
            raw = p.read_text(encoding="utf-8", errors="ignore")
            data = json.loads(raw)
            if isinstance(data, dict):
                parts = []
                for k in ["title", "field", "technical_field", "abstract", "summary", "description", "claims"]:
                    if k in data and data[k]:
                        val = data[k] if isinstance(data[k], str) else "\n".join(str(x) for x in data[k])
                        parts.append(f"{k.upper()}:\n{val}")
                if parts:
                    return "\n\n".join(parts)
                # Fallback to flattened string
                return json.dumps(data, indent=2)
            elif isinstance(data, list):
                return "\n".join(str(item) for item in data)
        except Exception as e:
            logger.warning(f"JSON parsing error: {e}")

    # 5. Tabular Data (CSV, TSV)
    if ext in {".csv", ".tsv"}:
        try:
            delim = "\t" if ext == ".tsv" else ","
            rows_text = []
            with open(path, "r", encoding="utf-8", errors="ignore") as f:
                reader = csv.reader(f, delimiter=delim)
                for row in reader:
                    if row:
                        rows_text.append(" | ".join(row))
            return "\n".join(rows_text[:300])  # Cap at top 300 rows
        except Exception as e:
            logger.warning(f"CSV extraction failed: {e}")

    # 6. HTML / XML Web Documents
    if ext in {".html", ".htm", ".xhtml", ".xml"}:
        try:
            from bs4 import BeautifulSoup
            content = p.read_text(encoding="utf-8", errors="ignore")
            soup = BeautifulSoup(content, "lxml" if "lxml" in BeautifulSoup.__module__ else "html.parser")
            for tag in soup(["script", "style", "nav", "footer"]):
                tag.decompose()
            return soup.get_text(separator="\n\n").strip()
        except Exception as e:
            logger.warning(f"HTML/XML extraction error: {e}")

    # 7. Rich Text Format (RTF)
    if ext == ".rtf":
        try:
            raw = p.read_text(encoding="utf-8", errors="ignore")
            # Strip RTF control words
            text = re.sub(r"\\[a-z0-9]+(?:\s|-?[0-9]+)?", " ", raw)
            text = re.sub(r"[{}]", " ", text)
            return text.strip()
        except Exception:
            pass

    # 8. Images with Optical Character Recognition (OCR)
    if ext in {".png", ".jpg", ".jpeg", ".bmp", ".tiff", ".webp"}:
        try:
            from PIL import Image
            import pytesseract
            img = Image.open(path)
            ocr_text = pytesseract.image_to_string(img)
            if ocr_text and ocr_text.strip():
                return ocr_text.strip()
            return f"[Patent Diagram / Image Document: {p.name}]"
        except Exception as e:
            logger.info(f"Tesseract OCR not active or failed: {e}")
            return f"[Schematic Drawing / Visual Patent Figure: {p.name}]"

    # 9. Universal Fallback: attempt binary text string extraction
    try:
        data = p.read_bytes()
        # Extract ASCII / UTF-8 printable character sequences >= 4 chars
        matches = re.findall(b"[\x20-\x7E\t\r\n]{4,}", data)
        if matches:
            extracted = "\n".join(m.decode("ascii", errors="ignore") for m in matches[:1500])
            if len(extracted.strip()) > 30:
                return extracted
    except Exception as e:
        logger.warning(f"Universal fallback failed: {e}")

    return f"[Uploaded Document: {p.name} - Format {ext}]"

def clean_text(text: str) -> str:
    if not text:
        return ""
    text = text.replace("\x00", " ")
    text = re.sub(r"\r\n|\r", "\n", text)
    text = re.sub(r"[ \t]+", " ", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()

def extract_patent_fields(raw_text: str, filename: str = "") -> dict:
    """
    Intelligently segments unstructured text from any uploaded document
    into standard patent sections: Title, Field, Abstract, Description, Claims.
    """
    text = clean_text(raw_text)
    if not text:
        clean_name = Path(filename).stem.replace("_", " ").replace("-", " ").title() if filename else "New Invention Specification"
        return {
            "title": clean_name,
            "field": "Technological Innovation & Applied Systems",
            "abstract": "",
            "description": "",
            "claims": ""
        }

    lines = [l.strip() for l in text.split("\n") if l.strip()]

    # 1. Title Extraction
    title = ""
    title_match = re.search(r"^(?:title|invention\s+title|patent\s+title)\s*[:\-]\s*(.+)$", text, re.IGNORECASE | re.MULTILINE)
    if title_match:
        title = title_match.group(1).strip()
    elif lines:
        # Check first 3 lines for a good title candidate
        for l in lines[:3]:
            if 10 <= len(l) <= 180 and not re.match(r"^(abstract|field|claims|page|patent|author|date)\b", l, re.IGNORECASE):
                title = l.strip("# ").strip()
                break
    if not title and filename:
        title = Path(filename).stem.replace("_", " ").replace("-", " ").title()
    if not title:
        title = "Autonomous Intelligent System Architecture"

    # 2. Abstract Extraction
    abstract = ""
    abs_match = re.search(r"(?:abstract|summary of the invention)\s*[:\-]?\s*\n*(.*?)(?=\n\s*(?:field|technical field|background|detailed description|claims|brief description|\d+\.)|\Z)", text, re.IGNORECASE | re.DOTALL)
    if abs_match:
        abstract = abs_match.group(1).strip()
    else:
        # Pick first substantive paragraph
        paragraphs = [p.strip() for p in text.split("\n\n") if len(p.strip()) > 80]
        if paragraphs:
            abstract = paragraphs[0]
            if len(paragraphs) > 1 and len(abstract) < 150:
                abstract += " " + paragraphs[1]

    # Limit abstract length
    if len(abstract) > 1200:
        abstract = abstract[:1197] + "..."

    # 3. Technical Field Extraction
    field = ""
    field_match = re.search(r"(?:technical field|field of the invention|field)\s*[:\-]?\s*\n*(.*?)(?=\n\s*(?:background|abstract|summary|detailed description|claims)|\Z)", text, re.IGNORECASE | re.DOTALL)
    if field_match:
        field = field_match.group(1).strip()
    else:
        # Derive from high-frequency technical keywords
        lower = text.lower()
        if "battery" in lower or "electrolyte" in lower or "electrode" in lower:
            field = "Electrochemical Energy Storage (H01M 10/0525, B82Y 30/00)"
        elif "quantum" in lower or "qubit" in lower:
            field = "Quantum Computing & Information Processing (G06N 10/00)"
        elif "traffic" in lower or "vehicle" in lower or "autonomous" in lower:
            field = "Intelligent Transportation & Edge AI (G08G 1/01, G06F 18/24)"
        elif "medical" in lower or "biosensor" in lower or "glucose" in lower or "analyte" in lower:
            field = "Biomedical Engineering & Continuous Diagnostics (A61B 5/145)"
        elif "neural" in lower or "transformer" in lower or "deep learning" in lower:
            field = "Artificial Intelligence & Distributed Deep Learning (G06N 3/08)"
        elif "robot" in lower or "drone" in lower or "uav" in lower:
            field = "Autonomous Aerial Robotics & Navigation (B64C 39/02, G05D 1/00)"
        else:
            field = "Advanced Computer-Implemented Systems & Technological Innovation"

    if len(field) > 200:
        field = field[:197] + "..."

    # 4. Claims Extraction
    claims = ""
    claims_match = re.search(r"(?:what is claimed is|patent claims|claims)\s*[:\-]?\s*\n*(.*?)(?=\n\s*(?:abstract|detailed description|drawings|brief description)|\Z)", text, re.IGNORECASE | re.DOTALL)
    if claims_match:
        claims = claims_match.group(1).strip()

    # 5. Detailed Description Extraction
    description = ""
    desc_match = re.search(r"(?:detailed description|detailed description of the invention|specification)\s*[:\-]?\s*\n*(.*?)(?=\n\s*(?:claims|what is claimed is)|\Z)", text, re.IGNORECASE | re.DOTALL)
    if desc_match:
        description = desc_match.group(1).strip()
    elif len(text) > 400:
        # Use substantive body
        description = text[:3000].strip()

    if len(description) > 3500:
        description = description[:3497] + "..."

    # If no explicit claims found in raw document, synthesize patentable claims
    if not claims:
        claims = synthesize_claims(title, field, abstract, description)

    # Extract atomic technical features (F1, F2, F3...)
    atomic_features = extract_atomic_features(f"{abstract} {description} {claims}", title=title)

    return {
        "title": title.strip(),
        "field": field.strip(),
        "abstract": abstract.strip(),
        "description": description.strip(),
        "claims": claims.strip(),
        "atomic_features": atomic_features
    }

def synthesize_claims(title: str, field: str, abstract: str, description: str = "") -> str:
    """
    Synthesizes standard USPTO/EPO compliant independent and dependent claims
    from unstructured abstract/description if explicit claims were not found in the upload.
    """
    clean_title = (title or "Autonomous Technological Apparatus").strip()
    clean_field = (field or "Applied Computing & Automation").strip()
    clean_abstract = (abstract or "").strip()
    clean_desc = (description or "").strip()

    combined = f"{clean_abstract} {clean_desc}".strip()
    sentences = [s.strip() for s in re.split(r"(?<=[.!?])\s+", combined) if len(s.strip()) > 20]

    def clean_clause(s: str, default_val: str) -> str:
        if not s:
            return default_val
        c = re.sub(r"^(?:a|an|the|this invention|the present disclosure|the system|the method|the apparatus|we propose)\s+", "", s, flags=re.I)
        c = re.sub(r"^(?:furthermore|additionally|moreover|in addition|also|wherein)\s+", "", c, flags=re.I)
        c = re.sub(r"[.!?]+$", "", c).strip()
        return c or default_val

    lim1 = clean_clause(sentences[0] if len(sentences) > 0 else "", f"execute operational workflows within {clean_field}")
    lim2 = clean_clause(sentences[1] if len(sentences) > 1 else "", "dynamically optimize throughput and mitigate operational latency")
    lim3 = clean_clause(sentences[2] if len(sentences) > 2 else "", "maintain continuous closed-loop feedback across variable operating cycles")

    c1 = (
        f"1. An apparatus for {clean_title} in the field of {clean_field}, comprising:\n"
        f"   a processing unit comprising one or more hardware processors;\n"
        f"   a memory communicatively coupled to the processing unit;\n"
        f"   an ingestion interface configured to receive operational parameters; and\n"
        f"   an execution module configured to {lim1}, wherein {lim2}."
    )
    c2 = f"2. The apparatus of claim 1, further comprising an adaptive feedback loop configured to {lim3}."
    c3 = f"3. A computer-implemented method for operating the apparatus of claim 1, comprising receiving real-time sensory inputs and executing sub-millisecond parameter optimization."
    return f"{c1}\n\n{c2}\n\n{c3}"

def extract_atomic_features(text: str, title: str = "", limit: int = 10) -> list:
    """
    Decomposes the invention text into numbered atomic technical features.
    Classifies feature type: Structural Element, Functional Execution,
    Algorithmic Step, Hardware Interface, or Physical Parameter.
    """
    sentences = [s.strip() for s in re.split(r"(?<=[.!?])\s+", text) if len(s.strip()) > 35]
    features = []

    tech_patterns = [
        ("Structural Element", ["comprising", "housing", "substrate", "layer", "assembly", "matrix", "anode", "cathode", "sensor", "transceiver"]),
        ("Algorithmic Step", ["algorithm", "neural", "model", "graph", "optimization", "decoding", "transformer", "reinforcement", "filter"]),
        ("Functional Execution", ["configured to", "operates to", "executing", "generating", "adjusting", "mitigating", "suppressing", "routing"]),
        ("Hardware Interface", ["processor", "fpga", "memory", "bus", "microcontroller", "edge compute", "circuit", "node"]),
        ("Physical Parameter", ["temperature", "latency", "frequency", "impedance", "voltage", "current", "thickness", "ratio", "threshold"])
    ]

    seen = set()
    for s in sentences:
        s_clean = re.sub(r"^[0-9]+[\.\)]\s*", "", s).strip()
        low = s_clean.lower()

        # Determine feature category
        cat = "Technical Element"
        for category, kws in tech_patterns:
            if any(k in low for k in kws):
                cat = category
                break

        # Check for meaningful technical phrases
        words = low.split()
        if len(words) >= 6 and s_clean not in seen and not low.startswith(("in this paper", "the authors", "we conclude", "table of contents")):
            seen.add(s_clean)
            features.append({
                "id": len(features) + 1,
                "label": f"F{len(features) + 1}",
                "category": cat,
                "feature": s_clean[:220]
            })
            if len(features) >= limit:
                break

    if not features:
        features = [
            {"id": 1, "label": "F1", "category": "Core Architecture", "feature": f"System architecture implementing {title or 'technological innovation'}"},
            {"id": 2, "label": "F2", "category": "Functional Execution", "feature": "Automated data acquisition and real-time parameter processing"},
            {"id": 3, "label": "F3", "category": "Algorithmic Step", "feature": "Closed-loop feedback control and dynamic error mitigation"}
        ]

    return features
