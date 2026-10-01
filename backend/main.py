from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.database import init_db
from backend.api.auth_routes import router as auth_router
from backend.api.document_routes import router as document_router
from backend.api.analysis_routes import router as analysis_router
from backend.api.assistant_routes import router as assistant_router
from backend.api.patent_routes import router as patent_router
from backend.api.report_routes import router as report_router


app = FastAPI(
    title="AI Patent Novelty Checker",
    version="1.0.0"
)


# ---------------- CORS ----------------

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ---------------- DATABASE & PRE-WARMING ----------------

@app.on_event("startup")
def startup():
    import threading
    init_db()

    def _async_prewarm():
        try:
            from backend.analysis.prior_art import precompute_patent_vectors
            precompute_patent_vectors()
        except Exception:
            pass

    threading.Thread(target=_async_prewarm, daemon=True).start()


# ---------------- ROOT ----------------

@app.get("/")
def root():
    return {
        "message": "AI Patent Novelty Checker is running",
        "docs": "/docs"
    }


# ---------------- ROUTES ----------------

app.include_router(
    auth_router,
    prefix="/api"
)

app.include_router(
    document_router,
    prefix="/api"
)

app.include_router(
    analysis_router,
    prefix="/api"
)

app.include_router(
    assistant_router,
    prefix="/api"
)

app.include_router(
    patent_router,
    prefix="/api"
)

app.include_router(
    report_router,
    prefix="/api"
)
