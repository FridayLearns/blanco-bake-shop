@echo off
REM ============================================================
REM   Blanco Bake Shop - Windows one-click launcher
REM   Double-click this file in File Explorer to start the site.
REM ============================================================

title Blanco Bake Shop - Local Server
cd /d "%~dp0"

echo.
echo  ============================================
echo    Blanco Bake Shop - Local Server Launcher
echo  ============================================
echo.

REM Check Node.js is installed
where node >nul 2>nul
if errorlevel 1 (
    echo  [ERROR] Node.js is not installed or not in PATH.
    echo.
    echo  Please install Node.js LTS from https://nodejs.org
    echo  Then run this file again.
    echo.
    pause
    exit /b 1
)

echo  [OK] Node.js found:
node --version
echo.

REM Install dependencies if node_modules is missing
if not exist "node_modules" (
    echo  [STEP 1/3] Installing dependencies ^(first time only, ~2 minutes^)...
    echo.
    call npm install
    if errorlevel 1 (
        echo.
        echo  [ERROR] npm install failed. See messages above.
        pause
        exit /b 1
    )
    echo.
) else (
    echo  [STEP 1/3] Dependencies already installed. Skipping.
    echo.
)

REM Initialize database if missing
if not exist "prisma\blanco.db" (
    echo  [STEP 2/3] Initializing SQLite database...
    call npm run db:push
    echo.
) else (
    echo  [STEP 2/3] Database already exists. Skipping.
    echo.
)

REM Start dev server
echo  [STEP 3/3] Starting dev server...
echo.
echo  ============================================
echo   Open your browser to: http://localhost:3000
echo   Press Ctrl + C in this window to stop.
echo  ============================================
echo.

call npm run dev

pause
