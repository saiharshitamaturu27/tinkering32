# AI Patent Novelty & Innovation Intelligence System

## Backend
From the project root:

```powershell
.\.venv\Scripts\activate
pip install -r requirements.txt
uvicorn backend.main:app --reload
```

Backend: http://127.0.0.1:8000
Swagger: http://127.0.0.1:8000/docs

## Frontend

```powershell
cd frontend
npm install
npm run dev
```

Frontend: http://localhost:5173

## Workflow implemented

1. Signup/Login
2. Dashboard
3. New invention
4. Multiple document upload
5. PDF/DOCX/TXT/image extraction
6. Invention understanding
7. Technical feature extraction
8. Semantic embeddings
9. FAISS engine
10. Feature/claim similarity
11. Local prior-art retrieval
12. Public patent-source links/connectors
13. Novelty-gap indicators
14. Inventive-step indicators
15. Patentability-oriented research indicators
16. AI assistant
17. PDF report

## Public sources

Google Patents, PatentsView, EPO Espacenet, WIPO PATENTSCOPE and J-PlatPat are exposed through the patent-source layer. Provider-specific API availability, authentication, rate limits and terms must be respected.

The current Google/EPO/WIPO/JPO connectors provide public search links. PatentsView has an optional API connector controlled by PATENTSVIEW_API_KEY.

## Important

This system is an AI-assisted research/prototyping tool. Similarity and novelty indicators are not legal conclusions and should not be represented as a guarantee of patentability.
