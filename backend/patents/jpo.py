def search(query: str):
    return {
        "source": "JPO",
        "query": query,
        "url": "https://www.j-platpat.inpit.go.jp/",
        "mode": "public-search-link",
        "message": "Use J-PlatPat for Japanese patent searching."
    }
