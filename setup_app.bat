@echo off
echo ===========================================
echo   SMARTCAREER AI - Assistant Setup
echo ===========================================
echo.

echo [1/3] Memeriksa Node.js...
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo Node.js tidak ditemukan! Mohon install terlebih dahulu dari https://nodejs.org/
    echo Jika sudah install, coba restart komputer Anda.
    pause
    exit /b
)
echo Node.js ditemukan.
echo.

echo [2/3] Menginstall Library (Dependencies)...
echo Proses ini mungkin memakan waktu internet...
call npm install
if %errorlevel% neq 0 (
    echo Gagal menginstall dependencies. Cek koneksi internet Anda.
    pause
    exit /b
)
echo Instalasi berhasil.
echo.

echo [3/3] Menjalankan Aplikasi...
echo Tunggu sebentar sampai muncul tulisan "Local: http://localhost:5173"
echo.
call npm run dev
pause
