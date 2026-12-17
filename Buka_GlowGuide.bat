@echo off
title GLOWGUIDE - Rekomendasi Skincare Lokal Indonesia
color 0D
chcp 65001 >nul

echo ===================================================
echo     MEMBUKA APLIKASI GLOWGUIDE...
echo ===================================================
echo.

set PATH=C:\Users\YOGA\.gemini\antigravity\tools\node-v20.18.0-win-x64;%PATH%
cd /d "%~dp0"

:: Buka browser langsung ke localhost:3000
start "" "http://localhost:3000"

:: Cek apakah server sudah aktif di port 3000
netstat -ano | findstr :3000 >nul
if %errorlevel% equ 0 (
    echo [OK] Aplikasi GlowGuide sudah aktif dan terbuka di browser!
    echo Anda dapat langsung menggunakannya.
    timeout /t 3 >nul
    exit
)

:: Jika belum aktif, jalankan mini server
echo Menjalankan server aplikasi...
node server.cjs
pause
