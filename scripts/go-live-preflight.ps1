# Preflight before go-live on digitalfraudsafe.in
# Usage: .\scripts\go-live-preflight.ps1

$ErrorActionPreference = "Stop"
$Root = Split-Path $PSScriptRoot -Parent

Write-Host ""
Write-Host "=== Go-live preflight (digitalfraudsafe.in) ===" -ForegroundColor Cyan
Write-Host ""

$checks = @(
    @{ Label = "deploy/Caddyfile"; Path = Join-Path $Root "deploy\Caddyfile" },
    @{ Label = "web/Dockerfile"; Path = Join-Path $Root "web\Dockerfile" },
    @{ Label = "docker-compose.staging.yml"; Path = Join-Path $Root "docker-compose.staging.yml" },
    @{ Label = ".env.staging.example"; Path = Join-Path $Root ".env.staging.example" },
    @{ Label = "docs/GO_LIVE.md"; Path = Join-Path $Root "docs\GO_LIVE.md" }
)

$missing = @()
foreach ($c in $checks) {
    if (Test-Path $c.Path) {
        Write-Host "[OK] $($c.Label)" -ForegroundColor Green
    } else {
        Write-Host "[!!] $($c.Label) missing" -ForegroundColor Red
        $missing += $c.Label
    }
}

Write-Host ""
Write-Host "DNS checklist (at your registrar):" -ForegroundColor Cyan
Write-Host "  [ ] A  @   -> VPS public IP" -ForegroundColor White
Write-Host "  [ ] A  www -> VPS public IP" -ForegroundColor White
Write-Host "  [ ] A  api -> VPS public IP" -ForegroundColor White

Write-Host ""
Write-Host "Server deploy command:" -ForegroundColor Cyan
Write-Host "  docker compose -f docker-compose.yml -f docker-compose.staging.yml --env-file .env.staging up -d --build" -ForegroundColor White

Write-Host ""
Write-Host "After deploy, verify:" -ForegroundColor Cyan
Write-Host "  curl https://api.digitalfraudsafe.in/api/v1/health" -ForegroundColor White
Write-Host "  curl -I https://www.digitalfraudsafe.in" -ForegroundColor White
Write-Host ""

if ($missing.Count -gt 0) {
    Write-Host "Missing files: $($missing -join ', ')" -ForegroundColor Red
    exit 1
}

Write-Host "Preflight files OK. Follow docs/GO_LIVE.md on your VPS." -ForegroundColor Green
Write-Host ""
