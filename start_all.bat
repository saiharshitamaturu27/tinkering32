@echo off
title AI Patent Checker - Master Launcher
cd /d "%~dp0"

echo ========================================================
echo  Launching Full AI Patent Checker Application
echo  Backend:  http://127.0.0.1:8000
echo  Frontend: http://localhost:5173
echo ========================================================

:: 1. Launch Backend in its own window
start "AI Patent Checker - Backend" cmd /k "run_backend.bat"

:: Wait 2 seconds for backend to initialize
timeout /t 2 /nobreak >nul

:: 2. Launch Frontend in its own window
start "AI Patent Checker - Frontend" cmd /k "run_frontend.bat"

:: Wait 3 seconds for Vite server
timeout /t 3 /nobreak >nul

:: 3. Open browser
start http://localhost:5173

echo.
echo Both servers are running!
echo You can close this launcher window anytime (the server windows will stay open).
timeout /t 5 >nul
