from urllib.parse import quote_plus
from .scraper import scrape_patent

def search_url(query: str):
    return f"https://patentscope.wipo.int/search/en/result.jsf?query={quote_plus(query)}"

def search(query: str):
    return {
        "source": "WIPO PATENTSCOPE",
        "query": query,
        "url": search_url(query),
        "mode": "live-search-and-scrape",
        "supported_jurisdictions": ["WO", "PCT"],
        "scrape_endpoint": "/api/patents/scrape",
        "message": "WIPO PCT international publication search and scraper available."
    }

def scrape(patent_id_or_url: str):
    """Scrapes WIPO PCT documents."""
    return scrape_patent(patent_id_or_url)
