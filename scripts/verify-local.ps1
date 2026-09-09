# Quick smoke test for local Milestone 0 + 1.
$ErrorActionPreference = "Stop"

$HealthUrl = "http://localhost:5080/api/v1/health"
$ChecksUrl = "http://localhost:5080/api/v1/public/checks"

Write-Host "=== Digital Guardian local verify ===" -ForegroundColor Cyan
Write-Host ""

# 1. Health
Write-Host "[1/4] Health check..." -NoNewline
try {
    $health = Invoke-RestMethod -Uri $HealthUrl -TimeoutSec 5
    Write-Host " OK" -ForegroundColor Green
    Write-Host "       status=$($health.status) phase=$($health.phase) storage=$($health.storage) rate_limit=$($health.rate_limit) database=$($health.database)"
    if ($health.storage -ne "postgres") {
        Write-Host "       WARN: Expected storage=postgres. Is Docker running? Run .\scripts\start-infra.ps1" -ForegroundColor Yellow
    }
} catch {
    Write-Host " FAIL" -ForegroundColor Red
    Write-Host "       API not reachable at $HealthUrl"
    Write-Host "       Start API: cd backend; dotnet run --project src/DigitalGuardian.Api"
    exit 1
}

# 2. Message check (scam)
Write-Host "[2/4] Scam message check..." -NoNewline
$scamBody = @{
    checkType     = "message"
    content       = "This is CBI officer. You are under digital arrest. Pay fine via UPI immediately."
    categoryHint  = "government_impersonation"
    shareBaseUrl  = "http://localhost:3000"
} | ConvertTo-Json -Compress

try {
    $scam = Invoke-RestMethod -Uri $ChecksUrl -Method POST -Body $scamBody -ContentType "application/json"
    Write-Host " OK" -ForegroundColor Green
    Write-Host "       id=$($scam.id) score=$($scam.risk_score) level=$($scam.risk_level)"
    $checkId = $scam.id
} catch {
    Write-Host " FAIL" -ForegroundColor Red
    Write-Host "       $($_.Exception.Message)"
    exit 1
}

# 3. Retrieve check by ID (persistence)
Write-Host "[3/4] Retrieve check by ID..." -NoNewline
try {
    $stored = Invoke-RestMethod -Uri "http://localhost:5080/api/v1/checks/$checkId" -TimeoutSec 5
    Write-Host " OK" -ForegroundColor Green
    Write-Host "       retrieved score=$($stored.risk_score)"
} catch {
    Write-Host " FAIL" -ForegroundColor Red
    Write-Host "       Check not found - Postgres persistence may be misconfigured."
    exit 1
}

# 4. Feedback
Write-Host "[4/4] Submit feedback..." -NoNewline
$feedbackBody = @{ helpful = $true; comment = "local verify" } | ConvertTo-Json -Compress
try {
    Invoke-WebRequest -Uri "http://localhost:5080/api/v1/checks/$checkId/feedback" -Method POST -Body $feedbackBody -ContentType "application/json" -UseBasicParsing | Out-Null
    Write-Host " OK" -ForegroundColor Green
} catch {
    Write-Host " FAIL" -ForegroundColor Red
    Write-Host "       $($_.Exception.Message)"
    exit 1
}

Write-Host ""
Write-Host "All checks passed. Open http://localhost:3000/check/message to test in the browser." -ForegroundColor Green
