@echo off
REM startup.bat - Start Climate Companion dev server (Windows)
SETLOCAL

echo =============================================
echo Climate Companion - Dev Server Starter
echo =============================================

n  REM Check Node.js is available
where node >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
  echo.
  echo ERROR: Node.js not found in PATH.
  echo Install Node.js (v18+) and re-run this script.
  pause
  exit /b 1
)

nREM Ensure we're in the repository root (package.json exists)
if not exist package.json (
  echo.
  echo ERROR: package.json not found. Please run this script from the project root.
  pause
  exit /b 1
)

nREM Install dependencies if node_modules is missing
if not exist node_modules (
  echo.
  echo node_modules not found — running npm install (this may take a few minutes)...
  npm install
  if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ERROR: npm install failed. Check the output above.
    pause
    exit /b 1
  )
)

nREM Start Vite dev server in a new console window
echo.
echo Starting dev server in a new console window...
start "Climate Companion (dev)" cmd /k "npm run dev"

necho.
necho Dev server launched. It will print the local URL (usually http://localhost:5173/) in the new window.
necho Press any key to open the local site in your default browser now, or close this window to skip.
pause >nul

nREM Try to open the default browser to the default Vite URL
start "" "http://localhost:5173/"

nendlocal
exit /b 0
