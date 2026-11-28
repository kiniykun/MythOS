@echo off
cd /d "%~dp0server"
if not exist node_modules call npm install --omit=dev --no-audit --no-fund
node server.js
pause
