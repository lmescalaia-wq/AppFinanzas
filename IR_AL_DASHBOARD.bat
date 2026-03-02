@echo off
title Lanzador Dashboard Financiero - Agencia IA
echo ====================================================
echo   INICIANDO DASHBOARD FINANCIERO (AGENCIA IA)
echo ====================================================
echo.
echo Requisito: Node.js y Python deben estar instalados.
echo.

:: Verificar si existe la carpeta node_modules
if not exist "node_modules" (
    echo [INFO] Instalando dependencias necesarias (Primera vez)...
    npm install
)

:: Ejecutar mediante el script de Python
echo [ACTIVO] Lanzando aplicacion...
python scripts/ejecutar.py

if %ERRORLEVEL% neq 0 (
    echo.
    echo ====================================================
    echo [ERROR] Hubo un problema al iniciar. 
    echo Asegurate de tener Python y Node.js instalados correctamente.
    echo ====================================================
    pause
) else (
    echo.
    echo [INFO] El servidor se ha cerrado.
    pause
)
exit
