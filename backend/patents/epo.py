from urllib.parse import quote_plus
from .scraper import scrape_patent

def search_url(query: str):
    return f"https://worldwide.espacenet.com/patent/search?q={quote_plus(query)}"

def search(query: str):
    return {
        "source": "EPO / Espacenet",
        "query": query,
        "url": search_url(query),
        "mode": "live-search-and-scrape",
        "supported_jurisdictions": ["EP", "WO", "DE", "FR", "GB", "CH"],
        "scrape_endpoint": "/api/patents/scrape",
        "message": "EPO Espacenet public search and full biblio/claims scraper available."
    }

def scrape(patent_id_or_url: str):
    """Scrapes European Patent Office documents."""
    return scrape_patent(patent_id_or_url)
