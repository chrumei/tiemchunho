@echo off
title Tiem Chu Nho - Local Server
cd /d "%~dp0"
echo Dang khoi dong may chu Tiem Chu Nho tai http://localhost:8765/ ...
start "" http://localhost:8765/
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0serve.ps1" -Port 8765
pause
