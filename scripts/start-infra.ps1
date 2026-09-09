# Start PostgreSQL + Redis for local development.
$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $PSScriptRoot

Set-Location $Root

Write-Host "Starting PostgreSQL and Redis..." -ForegroundColor Cyan
docker compose up -d postgres redis

function Wait-Healthy($Name, $MaxSeconds = 60) {
    $elapsed = 0
    while ($elapsed -lt $MaxSeconds) {
        $status = docker inspect --format "{{.State.Health.Status}}" $Name 2>$null
        if ($status -eq "healthy") { return $true }
        Start-Sleep -Seconds 2
        $elapsed += 2
    }
    return $false
}

if (-not (Wait-Healthy "dg-postgres")) {
    Write-Error "PostgreSQL did not become healthy in time. Run: docker compose logs postgres"
}

if (-not (Wait-Healthy "dg-redis")) {
    Write-Error "Redis did not become healthy in time. Run: docker compose logs redis"
}

Write-Host ""
Write-Host "Infrastructure ready:" -ForegroundColor Green
Write-Host "  PostgreSQL  localhost:5433  (digitalguardian / devpassword)"
Write-Host "  Redis       localhost:6379"
Write-Host ""
Write-Host "Next:" -ForegroundColor Yellow
Write-Host "  Terminal 2: cd backend; dotnet run --project src/DigitalGuardian.Api"
Write-Host "  Terminal 3: cd web; npm run dev"
Write-Host ""
Write-Host "Or run: .\scripts\dev.ps1 -LaunchApps"
