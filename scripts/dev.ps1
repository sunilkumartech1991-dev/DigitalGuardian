# Boot local Digital Guardian stack (Milestone 0).
param(
    [switch]$LaunchApps,
    [switch]$SkipInfra
)

$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $PSScriptRoot

Set-Location $Root

if (-not $SkipInfra) {
    & "$PSScriptRoot\start-infra.ps1"
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
}

if (-not $LaunchApps) {
    Write-Host ""
    Write-Host "Infra is up. Start the apps manually or re-run with -LaunchApps." -ForegroundColor Yellow
    exit 0
}

Write-Host ""
Write-Host "Launching API and Web in new windows..." -ForegroundColor Cyan

# Free ports if a previous dev session is still running.
& "$PSScriptRoot\stop-local.ps1" -ApiOnly | Out-Null
Start-Sleep -Seconds 1

Start-Process powershell -ArgumentList @(
    "-NoExit",
    "-Command",
    "Set-Location '$Root\backend'; Write-Host 'Digital Guardian API - http://localhost:5080' -ForegroundColor Green; dotnet run --project src/DigitalGuardian.Api"
)

Start-Process powershell -ArgumentList @(
    "-NoExit",
    "-Command",
    "Set-Location '$Root\web'; Write-Host 'Digital Guardian Web — http://localhost:3000' -ForegroundColor Green; npm run dev"
)

Write-Host ""
Write-Host "Waiting for API health check..." -ForegroundColor Cyan
$ready = $false
for ($i = 0; $i -lt 30; $i++) {
    try {
        $health = Invoke-RestMethod -Uri "http://localhost:5080/api/v1/health" -TimeoutSec 2
        $ready = $true
        break
    } catch {
        Start-Sleep -Seconds 2
    }
}

if ($ready) {
    Write-Host ""
    Write-Host "Stack is running!" -ForegroundColor Green
    Write-Host "  Web:    http://localhost:3000"
    Write-Host "  API:    http://localhost:5080/api/v1/health"
    Write-Host "  Health: status=$($health.status) storage=$($health.storage) database=$($health.database)"
    Write-Host ""
    Write-Host "Verify: .\scripts\verify-local.ps1"
} else {
    Write-Host ""
    Write-Host "API not ready yet — give it a few seconds, then run:" -ForegroundColor Yellow
    Write-Host "  .\scripts\verify-local.ps1"
}
