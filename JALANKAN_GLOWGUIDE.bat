@echo off
title GLOWGUIDE - Kenali Kulitmu, Temukan Skincare yang Tepat
color 0D

echo ====================================================================
echo                 GLOWGUIDE - SKINCARE LOKAL INDONESIA
echo ====================================================================
echo.
echo Sedang menyiapkan server dan membuka aplikasi di browser...
echo.

set PATH=C:\Users\YOGA\.gemini\antigravity\tools\node-v20.18.0-win-x64;%PATH%
cd /d "%~dp0"

start http://localhost:3000
call npx vite preview --port 3000 --host 127.0.0.1

pause
