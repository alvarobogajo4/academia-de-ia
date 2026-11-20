@echo off
rem Sube tu progreso a GitHub para verlo en el otro ordenador. Usalo al terminar de estudiar.
title Academia de IA
call "%~dp0herramientas\sincronizar.bat"
echo.
if not defined ACADEMIA_NO_PAUSA pause
