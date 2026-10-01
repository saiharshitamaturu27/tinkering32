@echo off
title AI Patent Checker - Backend Server
cd /d "%~dp0"
echo ========================================================
echo  Starting AI Patent Checker Backend Server (FastAPI)
echo  URL: http://127.0.0.1:8000
echo  Swagger API Docs: http://127.0.0.1:8000/docs
echo ========================================================
call "..\.venv\Scripts\activate.bat"
python -m uvicorn backend.main:app --reload --host 127.0.0.1 --port 8000
pause
