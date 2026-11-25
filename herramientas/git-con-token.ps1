# git pull / git push con un token de GitHub, sin gestor de credenciales.
# Para equipos donde la politica de seguridad bloquea el sh.exe de Git (p. ej. el portatil de empresa):
# alli Git no puede usar el gestor de credenciales, pero si puede autenticarse con un token.
#
# Uso (desde cualquier carpeta):
#   & 'C:\ruta\a\academia-de-ia\herramientas\git-con-token.ps1'               -> git pull
#   & 'C:\ruta\a\academia-de-ia\herramientas\git-con-token.ps1' -Accion push  -> git push
#
# Token: clasico (ghp_...) con solo el permiso "repo", o fine-grained (github_pat_...) con
# acceso a academia-de-ia y "Contents: Read and write". Minimo privilegio y con caducidad.
#
# Seguridad: el token se pide oculto (se ven asteriscos), solo vive en memoria durante este
# comando y viaja en variables de entorno del proceso; no se guarda en disco, ni en el
# historial de la terminal, ni en la configuracion de git.
# (Mensajes sin tildes a proposito: Windows PowerShell 5.1 lee este archivo como ANSI.)
param([ValidateSet('pull', 'push')][string]$Accion = 'pull')

$repo = Split-Path -Parent $PSScriptRoot   # la carpeta de la academia (este script vive en herramientas/)
$usuario = 'alvarobogajo4'

$seguro = Read-Host 'Pega el token (ghp_... o github_pat_...) y pulsa Enter' -AsSecureString
$ptr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($seguro)
try {
  $token = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($ptr).Trim()
} finally {
  [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ptr)
}

if (-not $token.StartsWith('github_pat_') -and -not $token.StartsWith('ghp_')) {
  Write-Host "Eso no parece un token de GitHub ($($token.Length) caracteres, no empieza por ghp_ ni github_pat_). No se ha enviado nada." -ForegroundColor Yellow
  return
}
Write-Host "Token recibido ($($token.Length) caracteres). Conectando con GitHub..."
Write-Host "(Los avisos 'cannot spawn ... sh.exe' son normales en este equipo: ignoralos.)" -ForegroundColor DarkGray

$basico = [Convert]::ToBase64String([Text.Encoding]::ASCII.GetBytes("${usuario}:$token"))
$env:GIT_CONFIG_COUNT = '1'
$env:GIT_CONFIG_KEY_0 = 'http.https://github.com/.extraheader'
$env:GIT_CONFIG_VALUE_0 = "AUTHORIZATION: basic $basico"
$env:GIT_TERMINAL_PROMPT = '0'
try {
  git -C $repo $Accion
  if ($LASTEXITCODE -eq 0) { Write-Host "Hecho: git $Accion terminado sin errores." -ForegroundColor Green }
  else {
    Write-Host "git $Accion ha fallado (codigo $LASTEXITCODE)." -ForegroundColor Red
    Write-Host "Si dice 403: al token le falta permiso (clasico: 'repo'; fine-grained: 'Contents')." -ForegroundColor Yellow
    Write-Host "Si dice 401 o 'Invalid username or token': el token esta mal copiado, caducado o regenerado." -ForegroundColor Yellow
  }
} finally {
  Remove-Item Env:GIT_CONFIG_COUNT, Env:GIT_CONFIG_KEY_0, Env:GIT_CONFIG_VALUE_0, Env:GIT_TERMINAL_PROMPT -ErrorAction SilentlyContinue
  $token = $null; $basico = $null
}
