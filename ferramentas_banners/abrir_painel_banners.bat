@echo off
chcp 65001 >nul
cd /d "%~dp0\.."
echo ========================================================
echo   Abrindo Painel de Banners Shopee — Base Util
echo ========================================================
echo.

where python >nul 2>nul
if %errorlevel%==0 (
  python "ferramentas_banners\painel_banners.py"
  goto :fim
)

where py >nul 2>nul
if %errorlevel%==0 (
  py -3 "ferramentas_banners\painel_banners.py"
  goto :fim
)

echo [ERRO] Python nao encontrado neste computador.
echo Instale o Python 3 em https://www.python.org/downloads/
echo (marque a opcao "Add Python to PATH" na instalacao).

:fim
echo.
pause
