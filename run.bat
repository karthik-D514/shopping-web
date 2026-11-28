@echo off
title Sprinklez Boutique - Local Server
cd /d "%~dp0"
echo Starting Sprinklez Boutique Local Server...
python serve.py
if %ERRORLEVEL% NEQ 0 (
    echo Python not found directly, trying default browser launch...
    start index.html
)
pause
