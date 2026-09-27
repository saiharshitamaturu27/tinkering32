"""
Comprehensive Patent Web Scraper for Google Patents, EPO Espacenet, WIPO PATENTSCOPE, and USPTO.
Extracts title, abstract, claims, descriptions, inventors, assignees, dates, citations, and classifications.
"""

import re
import logging
from typing import Optional, Dict, Any, List
from urllib.parse import urlparse, parse_qs, unquote
import requests
from bs4 import BeautifulSoup

logger = logging.getLogger(__name__)

DEFAULT_HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) "
        "Chrome/124.0.0.0 Safari/537.36"
    ),
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.9",
}


def normalize_patent_id(raw_id: str) -> str:
    """
    Normalizes patent identifiers into standard format (e.g. 'US 10,490,852 B2' -> 'US10490852B2').
    """
    cleaned = re.sub(r"[\s\-_,\./]", "", raw_id.upper().strip())
    # Handle country prefix if missing and numeric
    if cleaned.isdigit():
        cleaned = f"US{cleaned}"
    return cleaned


def extract_patent_id_from_url(url_or_id: str) -> Optional[str]:
    """
    Extracts the normalized publication number from Google Patents, EPO, WIPO, or USPTO URLs.
    Supports:
    - https://patents.google.com/patent/US10490852B2/en
    - https://worldwide.espacenet.com/patent/search/family/074819203/publication/EP3891823A1?q=EP3891823
    - https://worldwide.espacenet.com/publicationDetails/biblio?CC=EP&NR=3891823A1
    - https://patentscope.wipo.int/search/en/detail.jsf?docId=WO2023018241
    - Raw identifiers like US10490852B2, EP3891823, WO2023018241A1
    """
    raw = url_or_id.strip()

    # Direct patent ID pattern: 2 letter country code followed by numbers and optional kind code
    direct_match = re.match(r"^[A-Za-z]{2}[0-9]{4,12}[A-Za-z0-9]{0,4}$", raw)
    if direct_match:
        return normalize_patent_id(raw)

    # 1. Google Patents URL: .../patent/{ID}/...
    gp_match = re.search(r"patents\.google\.com/patent/([A-Za-z0-9]+)", raw)
    if gp_match:
        return normalize_patent_id(gp_match.group(1))

    # 2. EPO Espacenet URL: .../publication/([A-Za-z0-9]+) or CC=...&NR=...
    epo_match = re.search(r"espacenet\.com/.*?/publication/([A-Za-z0-9]+)", raw)
    if epo_match:
        return normalize_patent_id(epo_match.group(1))

    epo_params = re.search(r"CC=([A-Za-z]{2})&NR=([0-9]+[A-Za-z0-9]*)", raw, re.IGNORECASE)
    if epo_params:
        return normalize_patent_id(f"{epo_params.group(1)}{epo_params.group(2)}")

    # 3. WIPO PATENTSCOPE URL: docId=(WO[0-9]+)
    wipo_match = re.search(r"patentscope\.wipo\.int/.*?docId=([A-Za-z0-9]+)", raw)
    if wipo_match:
        return normalize_patent_id(wipo_match.group(1))

    # 4. Fallback search for any standard patent pattern inside the string
    fallback = re.search(r"\b([A-Z]{2}[0-9]{6,11}[A-Z][0-9]?)\b", raw.upper())
    if fallback:
        return normalize_patent_id(fallback.group(1))

    return normalize_patent_id(raw)


def scrape_google_patent(patent_id: str, timeout: int = 15) -> Dict[str, Any]:
    """
    Scrapes a patent document from the global patent index hosted on Google Patents.
    Google Patents mirrors US, EP, WO (WIPO), JP, CN, KR, CA, and DE patents in full text.
    """
    url = f"https://patents.google.com/patent/{patent_id}/en"
    
    try:
        response = requests.get(url, headers=DEFAULT_HEADERS, timeout=timeout)
        if response.status_code == 404:
            # Try without '/en'
            url_alt = f"https://patents.google.com/patent/{patent_id}"
            response = requests.get(url_alt, headers=DEFAULT_HEADERS, timeout=timeout)

        response.raise_for_status()
    except requests.RequestException as e:
        logger.error(f"Failed to fetch patent {patent_id}: {e}")
        return {
            "success": False,
            "patent_id": patent_id,
            "error": f"HTTP request failed: {str(e)}",
            "url": url,
        }

    soup = BeautifulSoup(response.text, "html.parser")

    # --- Title ---
    title = ""
    title_meta = soup.find("meta", {"name": "DC.title"})
    if title_meta and title_meta.get("content"):
        title = title_meta["content"].strip()
    elif soup.find("title"):
        title = soup.find("title").text.split("-")[0].strip()

    # Clean redundant whitespace / newlines
    title = re.sub(r"\s+", " ", title)

    # --- Abstract ---
    abstract = ""
    desc_meta = soup.find("meta", {"name": "DC.description"})
    if desc_meta and desc_meta.get("content"):
        abstract = desc_meta["content"].strip()
    else:
        abs_elem = soup.find("section", {"itemprop": "abstract"}) or soup.find("div", class_="abstract")
        if abs_elem:
            abstract = abs_elem.get_text(separator=" ", strip=True)

    abstract = re.sub(r"\s+", " ", abstract)

    # --- Dates ---
    filing_date = None
    pub_date = None

    for meta in soup.find_all("meta", {"name": "DC.date"}):
        scheme = meta.get("scheme")
        val = meta.get("content", "").strip()
        if scheme == "dateSubmitted" or not filing_date:
            filing_date = val
        if scheme == "issue" or scheme == "date":
            pub_date = val

    # Fallback to time elements
    if not pub_date:
        pub_elem = soup.find("time", {"itemprop": "publicationDate"}) or soup.find("dd", {"itemprop": "publicationDate"})
        if pub_elem:
            pub_date = pub_elem.get_text(strip=True)

    # --- Inventors & Assignees ---
    inventors = []
    assignees = []

    for meta in soup.find_all("meta", {"name": "DC.contributor"}):
        scheme = meta.get("scheme")
        name = meta.get("content", "").strip()
        if not name:
            continue
        if scheme == "inventor":
            inventors.append(name)
        elif scheme == "assignee":
            assignees.append(name)
        else:
            inventors.append(name)

    # Deduplicate while preserving order
    inventors = list(dict.fromkeys(inventors))
    assignees = list(dict.fromkeys(assignees))

    # --- Claims ---
    claims = []
    claims_section = soup.find("section", {"itemprop": "claims"})
    if claims_section:
        claim_divs = claims_section.find_all("div", class_="claim-text")
        if claim_divs:
            for c in claim_divs:
                txt = c.get_text(separator=" ", strip=True)
                txt = re.sub(r"\s+", " ", txt)
                if len(txt) > 15:
                    claims.append(txt)
        else:
            # Try dd or text blocks
            for dd in claims_section.find_all(["dd", "div"]):
                t = dd.get_text(separator=" ", strip=True)
                if re.match(r"^\d+\.", t) and len(t) > 20:
                    claims.append(re.sub(r"\s+", " ", t))

    # Clean and filter duplicates in claims
    cleaned_claims = []
    seen = set()
    for c in claims:
        # Check if already starts with claim number
        num_match = re.match(r"^(\d+)\.\s*(.*)", c)
        if num_match:
            c_num = num_match.group(1)
            if c_num not in seen:
                seen.add(c_num)
                cleaned_claims.append(c)
        else:
            if c not in seen:
                seen.add(c)
                cleaned_claims.append(f"{len(cleaned_claims) + 1}. {c}")

    independent_claims = []
    dependent_claims = []
    for c in cleaned_claims:
        if re.search(r"\b(according to claim|of claim|as claimed in claim)\b", c, re.IGNORECASE):
            dependent_claims.append(c)
        else:
            independent_claims.append(c)

    # --- Citations / Backward References ---
    cited_patents = []
    for meta in soup.find_all("meta", {"name": "DC.relation"}):
        if meta.get("scheme") == "references":
            raw_ref = meta.get("content", "").replace(":", "")
            if raw_ref:
                cited_patents.append(raw_ref)

    # Also search citation tables
    for ref_link in soup.find_all("a", href=re.compile(r"/patent/[A-Z0-9]+")):
        ref_id = ref_link.text.strip()
        if re.match(r"^[A-Z]{2}[0-9]+", ref_id) and ref_id != patent_id:
            cited_patents.append(ref_id)

    cited_patents = list(dict.fromkeys(cited_patents))[:25]

    # --- Classifications (CPC / IPC) ---
    classifications = []
    for code_elem in soup.find_all("span", itemprop="Code"):
        code = code_elem.text.strip()
        if code and code not in classifications:
            classifications.append(code)

    # Extract jurisdiction from ID prefix
    jurisdiction = patent_id[:2].upper() if len(patent_id) >= 2 else "UNKNOWN"

    return {
        "success": True,
        "patent_id": patent_id,
        "jurisdiction": jurisdiction,
        "title": title,
        "abstract": abstract,
        "filing_date": filing_date,
        "publication_date": pub_date,
        "inventors": inventors,
        "assignee": assignees[0] if assignees else (inventors[0] if inventors else "Individual Inventor"),
        "all_assignees": assignees,
        "claims_count": len(cleaned_claims),
        "independent_claims_count": len(independent_claims),
        "dependent_claims_count": len(dependent_claims),
        "claims": cleaned_claims[:20],  # Return up to 20 claims for performance
        "sample_claim_1": cleaned_claims[0] if cleaned_claims else "No claims extracted.",
        "cited_prior_art": cited_patents,
        "classifications": classifications[:10],
        "source_url": url,
        "text_summary": f"Title: {title}\nAbstract: {abstract}\nIndependent Claim: {cleaned_claims[0] if cleaned_claims else ''}"
    }


def scrape_patent(url_or_id: str, timeout: int = 15) -> Dict[str, Any]:
    """
    Unified entry point: accepts ANY patent URL (Google Patents, EPO Espacenet, WIPO PATENTSCOPE, USPTO)
    or standard patent number, extracts the ID, scrapes all data, and returns clean structured JSON.
    """
    patent_id = extract_patent_id_from_url(url_or_id)
    if not patent_id:
        return {
            "success": False,
            "error": f"Could not identify a valid patent publication number from input: '{url_or_id}'. Expected e.g. US10490852B2, EP3891823A1, WO2023018241.",
            "input": url_or_id,
        }

    data = scrape_google_patent(patent_id, timeout=timeout)
    data["input_url_or_id"] = url_or_id
    return data
