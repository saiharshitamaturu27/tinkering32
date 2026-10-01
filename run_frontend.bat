@echo off
title AI Patent Checker - Frontend UI
cd /d "%~dp0frontend"
echo ========================================================
echo  Starting AI Patent Checker Frontend (React + Vite)
echo  URL: http://localhost:5173
echo ========================================================
call npm run dev
pause
