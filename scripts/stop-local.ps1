# Stop processes commonly used for local Digital Guardian dev.
param(
    [switch]$ApiOnly,
    [switch]$InfraOnly
)

function Stop-Port($Port) {
    $procIds = Get-NetTCPConnection -LocalPort $Port -ErrorAction SilentlyContinue |
        Select-Object -ExpandProperty OwningProcess -Unique
    foreach ($procId in $procIds) {
        if ($procId -and $procId -ne 0) {
            $name = (Get-Process -Id $procId -ErrorAction SilentlyContinue).ProcessName
            Write-Host "Stopping $name (PID $procId) on port $Port"
            Stop-Process -Id $procId -Force -ErrorAction SilentlyContinue
        }
    }
}

if (-not $InfraOnly) {
    Stop-Port 5080
    Stop-Port 3000
}

if (-not $ApiOnly) {
    Write-Host "Stopping Docker infra (postgres, redis)..."
    $Root = Split-Path -Parent $PSScriptRoot
    Set-Location $Root
    docker compose stop postgres redis 2>$null
}

Write-Host "Done." -ForegroundColor Green
