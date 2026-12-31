@echo off
cd /d "%~dp0"
if not exist "runtime\node.exe" goto systemnode
"runtime\node.exe" server.js --open
goto finished
:systemnode
where node >nul 2>nul
if errorlevel 1 goto missing
node server.js --open
:finished
if errorlevel 1 goto failed
exit /b 0
:missing
echo Install Node.js 20 or later to run Friends Desk.
goto failed
:failed
echo Friends Desk could not start.
pause
exit /b 1
