import os
import requests

BASE_URL = "https://search.patentsview.org/api/v1/patent/"

def search(query: str, limit: int = 10):
    api_key = os.getenv("PATENTSVIEW_API_KEY")
    if not api_key:
        return {
            "source": "PatentsView",
            "query": query,
            "results": [],
            "configured": False,
            "message": "Set PATENTSVIEW_API_KEY in .env to enable API retrieval."
        }

    # Keep the connector isolated so its endpoint/query format can be
    # updated independently when the provider changes.
    try:
        response = requests.get(
            BASE_URL,
            params={"q": query, "f": '{"patent_id":true,"patent_title":true}', "o": f'{{"size":{limit}}}'},
            headers={"X-Api-Key": api_key},
            timeout=20,
        )
        response.raise_for_status()
        return {"source": "PatentsView", "query": query, "results": response.json(), "configured": True}
    except Exception as exc:
        return {"source": "PatentsView", "query": query, "results": [], "configured": True, "error": str(exc)}
