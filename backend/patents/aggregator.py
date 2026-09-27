from .google_patents import search as google_search
from .epo import search as epo_search
from .wipo import search as wipo_search
from .jpo import search as jpo_search
from .patentsview import search as patentsview_search
from .scraper import scrape_patent, extract_patent_id_from_url

def search_public_sources(query: str):
    return [
        google_search(query),
        epo_search(query),
        wipo_search(query),
        jpo_search(query),
        patentsview_search(query),
    ]

def scrape_source(url_or_id: str, timeout: int = 15):
    """Unified scraper entry point for Google Patents, EPO, WIPO, and USPTO."""
    return scrape_patent(url_or_id, timeout=timeout)
