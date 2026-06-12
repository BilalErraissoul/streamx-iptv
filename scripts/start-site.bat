@echo off
cd /d "%~dp0.."
echo.
echo  StreamX - Starting site...
echo.
node scripts\repair.js
set NODE_TLS_REJECT_UNAUTHORIZED=0
npm run dev
pause
