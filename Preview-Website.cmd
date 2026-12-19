@echo off
cd /d "%~dp0"
where node >nul 2>nul || (start "" "ASTRA-Website.html" & exit /b)
node scripts\website.cjs --open
if errorlevel 1 pause
