@echo off
rem Trae el progreso del otro ordenador y abre la academia en el navegador.
title Academia de IA
call "%~dp0herramientas\sincronizar.bat"
if errorlevel 1 (
  echo.
  echo Abro la academia igualmente con lo que hay en este ordenador.
  timeout /t 6 >nul
)
if not defined ACADEMIA_NO_ABRIR start "" "%~dp0index.html"
