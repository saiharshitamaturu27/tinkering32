from urllib.parse import quote_plus
from .scraper import scrape_patent

def search_url(query: str):
    return f"https://patents.google.com/?q={quote_plus(query)}"

def search(query: str):
    return {
        "source": "Google Patents",
        "query": query,
        "url": search_url(query),
        "mode": "live-search-and-scrape",
        "supported_jurisdictions": ["US", "EP", "WO", "JP", "CN", "KR", "CA", "DE", "GB"],
        "scrape_endpoint": "/api/patents/scrape",
        "message": "Direct patent scraping and search available."
    }

def scrape(patent_id_or_url: str):
    """Scrapes full patent text, claims, abstract, and metadata."""
    return scrape_patent(patent_id_or_url)
