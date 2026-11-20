@echo off
rem ------------------------------------------------------------------
rem  Sincroniza el progreso de la academia con GitHub.
rem  1) Guarda progreso.json si ha cambiado (solo ese archivo).
rem  2) Trae los cambios del otro ordenador (git pull).
rem     Si los dos ordenadores tienen progreso nuevo, los junta:
rem     ninguna leccion completada se pierde.
rem  3) Sube el resultado (git push).
rem  Lo llaman "Abrir academia.bat" y "Guardar progreso.bat".
rem ------------------------------------------------------------------
setlocal
cd /d "%~dp0.."

where git >nul 2>nul
if errorlevel 1 (
  echo No encuentro git en este ordenador. Instala Git para Windows y vuelve a probar.
  exit /b 1
)

echo Sincronizando tu progreso...

rem 1) Guarda el progreso de este ordenador, si ha cambiado
git diff --quiet -- progreso.json
if errorlevel 1 (
  git add -- progreso.json
  git commit -q -m "Progreso de estudio" -- progreso.json
  echo   - Progreso de este ordenador guardado.
)

rem 2) Trae lo del otro ordenador
git pull -q --no-rebase --autostash --no-edit >nul 2>nul
if errorlevel 1 call :conflicto
if errorlevel 1 exit /b 1

rem 3) Sube
git push -q >nul 2>nul
if errorlevel 1 (
  echo.
  echo No he podido subir el progreso a GitHub. Comprueba la conexion a internet
  echo y vuelve a ejecutar "Guardar progreso". Tu progreso esta guardado en este ordenador.
  exit /b 1
)
echo   - Listo: tu progreso esta igual en GitHub y en este ordenador.
exit /b 0

rem ------------------------------------------------------------------
:conflicto
rem Si no hay conflicto en progreso.json, el fallo es otro (sin internet, cambios en otros archivos)
git ls-files -u -- progreso.json | findstr . >nul
if errorlevel 1 (
  git merge --abort >nul 2>nul
  echo.
  echo No he podido traer los cambios de GitHub ^(sin internet o hay otros archivos en conflicto^).
  echo Tu progreso esta guardado en este ordenador. Si se repite, pidele ayuda a Claude Code.
  exit /b 1
)
rem Los dos ordenadores tienen progreso nuevo: se juntan las lecciones y los pasos de ambos
powershell -NoProfile -Command "$a=git show :2:progreso.json|Out-String|ConvertFrom-Json; $b=git show :3:progreso.json|Out-String|ConvertFrom-Json; $c=@(@($a.completadas)+@($b.completadas)|Where-Object{$_}|Sort-Object -Unique); $p=[ordered]@{}; foreach($x in @($a,$b)){ if($x.pasos){ foreach($k in $x.pasos.PSObject.Properties){ $p[$k.Name]=@(@($p[$k.Name])+@($k.Value)|Where-Object{$_ -ne $null}|Sort-Object -Unique) } } }; $r=[ordered]@{version=1; actualizado=[math]::Max([long]$a.actualizado,[long]$b.actualizado); completadas=$c; pasos=$p}; [IO.File]::WriteAllText((Join-Path (Get-Location) 'progreso.json'), ($r|ConvertTo-Json -Depth 6), (New-Object Text.UTF8Encoding $false))"
if errorlevel 1 (
  git merge --abort >nul 2>nul
  echo No he podido juntar el progreso de los dos ordenadores. Pidele ayuda a Claude Code.
  exit /b 1
)
git ls-files -u | findstr /v /c:"progreso.json" | findstr . >nul
if not errorlevel 1 (
  git merge --abort >nul 2>nul
  echo Hay otros archivos en conflicto ademas del progreso. Pidele ayuda a Claude Code.
  exit /b 1
)
git add -- progreso.json
git commit -q --no-edit
echo   - Habia progreso nuevo en los dos ordenadores: lo he juntado.
exit /b 0
