@echo off
echo ===================================================
echo   Mohan Vechangi - Full-Stack Portfolio Launcher
echo ===================================================
echo Starting Express Backend on http://localhost:5000 ...
start "Portfolio-Backend" cmd /k "cd /d %~dp0server && node server.js"
timeout /t 2 >nul

echo Starting Vite React Frontend on http://localhost:5173 ...
start "Portfolio-Frontend" cmd /k "cd /d %~dp0client && npm run dev"
timeout /t 3 >nul

echo Opening Browser...
start http://localhost:5173
echo Application is running!
