$ErrorActionPreference = 'Stop'

$backendRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$daphne = Join-Path $backendRoot '.venv\Scripts\daphne.exe'

if (-not (Test-Path -LiteralPath $daphne)) {
    throw 'Daphne no está instalado en .venv. Creá el entorno e instalá requirements.txt antes de iniciar.'
}

if (-not $env:DJANGO_ENV) {
    $env:DJANGO_ENV = 'development'
}

Set-Location $backendRoot
& $daphne -b 127.0.0.1 -p 8000 backend.asgi:application
if ($LASTEXITCODE -ne 0) {
    exit $LASTEXITCODE
}
