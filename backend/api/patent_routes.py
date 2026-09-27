from typing import List, Optional
from fastapi import APIRouter, Depends, Query, HTTPException
from pydantic import BaseModel, HttpUrl
from ..auth.auth import current_user, optional_user
from ..patents.aggregator import search_public_sources, scrape_source
from ..patents.scraper import scrape_patent, extract_patent_id_from_url

router = APIRouter(prefix="/patents", tags=["Patent Sources & Scraper"])


class ScrapeRequest(BaseModel):
    url_or_id: str
    timeout: Optional[int] = 15


class BatchScrapeRequest(BaseModel):
    urls_or_ids: List[str]
    timeout: Optional[int] = 15


@router.get("/sources")
def sources(user=Depends(optional_user)):
    """List supported patent registries and databases."""
    return [
        {"name": "Google Patents", "url": "https://patents.google.com/", "jurisdictions": "Global (US, EP, WO, JP, CN, KR, CA, DE, GB)"},
        {"name": "USPTO PatentsView", "url": "https://search.patentsview.org/", "jurisdictions": "United States (US)"},
        {"name": "EPO Espacenet", "url": "https://worldwide.espacenet.com/", "jurisdictions": "European Patent Office (EP, WO, DE, FR, GB, CH)"},
        {"name": "WIPO PATENTSCOPE", "url": "https://patentscope.wipo.int/", "jurisdictions": "International PCT (WO)"},
        {"name": "J-PlatPat", "url": "https://www.j-platpat.inpit.go.jp/", "jurisdictions": "Japan Patent Office (JP)"},
        {"name": "CNIPA", "url": "https://english.cnipa.gov.cn/", "jurisdictions": "China National IP Admin (CN)"},
        {"name": "Local Patent Database", "url": "internal://faiss", "jurisdictions": "Dense Vector Embeddings & Local Prior-Art Cache"}
    ]


@router.get("/search")
def search(q: str = Query(min_length=2), user=Depends(optional_user)):
    """Generate search URLs and query descriptors across all public patent sources."""
    return {"query": q, "sources": search_public_sources(q)}


@router.post("/scrape")
def scrape_single_patent(payload: ScrapeRequest, user=Depends(optional_user)):
    """
    Scrape complete patent specifications, claims, abstract, inventors, assignees,
    and citations from Google Patents, EPO Espacenet, WIPO PATENTSCOPE, or USPTO.
    Accepts any patent URL or standard patent publication ID.
    """
    if not payload.url_or_id or not payload.url_or_id.strip():
        raise HTTPException(status_code=400, detail="Patent URL or publication ID is required.")

    result = scrape_source(payload.url_or_id.strip(), timeout=payload.timeout or 15)
    if not result.get("success"):
        raise HTTPException(
            status_code=404 if "Could not identify" in result.get("error", "") else 502,
            detail=result.get("error", "Failed to retrieve patent data.")
        )
    return result


@router.get("/details/{patent_id}")
def get_patent_by_id(patent_id: str, user=Depends(optional_user)):
    """Retrieve full scraped patent dossier by normalized publication number (e.g. US10490852B2, EP3891823A1)."""
    norm_id = extract_patent_id_from_url(patent_id)
    if not norm_id:
        raise HTTPException(status_code=400, detail=f"Invalid patent identifier: {patent_id}")
    
    result = scrape_patent(norm_id)
    if not result.get("success"):
        raise HTTPException(status_code=404, detail=result.get("error", "Patent not found."))
    return result


@router.post("/batch-scrape")
def batch_scrape_patents(payload: BatchScrapeRequest, user=Depends(optional_user)):
    """Scrape multiple patent documents concurrently or sequentially (up to 10 at once)."""
    items = payload.urls_or_ids[:10]  # Cap at 10 to avoid rate limits
    results = []

    for item in items:
        if not item or not item.strip():
            continue
        try:
            res = scrape_source(item.strip(), timeout=payload.timeout or 15)
            results.append(res)
        except Exception as e:
            results.append({"success": False, "input": item, "error": str(e)})

    return {
        "count": len(results),
        "results": results
    }
