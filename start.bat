@echo off
echo ===================================================
echo   Mohan Vechangi - Portfolio Launcher
echo ===================================================
echo Starting Express API on http://localhost:5000 ...
start "Portfolio-Backend" cmd /k "cd /d %~dp0server && npm run dev"
timeout /t 2 >nul

echo Starting Vite React Frontend on http://localhost:5173 ...
start "Portfolio-Frontend" cmd /k "cd /d %~dp0client && npm run dev"
timeout /t 2 >nul

echo Opening Browser...
start http://localhost:5173
echo Application is running!
