# Latency benchmark — Phase 1 local baseline
# Targets: p95 text/URL < 5s, screenshot < 15s (PRD §11)
$ErrorActionPreference = "Stop"

$ChecksUrl = "http://localhost:5080/api/v1/public/checks"
$HealthUrl = "http://localhost:5080/api/v1/health"
$Iterations = 5

function Get-P95([double[]]$values) {
    if ($values.Count -eq 0) { return 0 }
    $sorted = $values | Sort-Object
    $idx = [math]::Ceiling(0.95 * $sorted.Count) - 1
    if ($idx -lt 0) { $idx = 0 }
    return $sorted[$idx]
}

Write-Host "=== Digital Guardian latency benchmark ===" -ForegroundColor Cyan
Write-Host ""

$redisCli = "C:\Program Files\Redis\redis-cli.exe"
if (Test-Path $redisCli) { & $redisCli -h 127.0.0.1 -p 6379 FLUSHDB | Out-Null }

try {
    $health = Invoke-RestMethod -Uri $HealthUrl -TimeoutSec 5
    Write-Host "API: $($health.status) | OCR: $($health.ocr)" -ForegroundColor Gray
} catch {
    Write-Host "API not reachable at $HealthUrl" -ForegroundColor Red
    exit 1
}

$messageTimes = @()
$messageBody = @{
    checkType    = "message"
    content      = "Your WhatsApp will be suspended in 24 hours. Verify KYC immediately at http://fake-kyc.example"
    categoryHint = "whatsapp_sms"
    shareBaseUrl = "http://localhost:3000"
} | ConvertTo-Json -Compress

Write-Host "Message checks ($Iterations iterations)..." -ForegroundColor Yellow
for ($i = 1; $i -le $Iterations; $i++) {
    $sw = [System.Diagnostics.Stopwatch]::StartNew()
    $null = Invoke-RestMethod -Uri $ChecksUrl -Method POST -Body $messageBody -ContentType "application/json"
    $sw.Stop()
    $messageTimes += $sw.Elapsed.TotalMilliseconds
    Write-Host ("  #{0}: {1:N0} ms" -f $i, $sw.Elapsed.TotalMilliseconds) -ForegroundColor DarkGray
}

$urlTimes = @()
$urlBody = @{
    checkType    = "url"
    content      = "https://rb1-verify-account.in/login"
    categoryHint = "general"
    shareBaseUrl = "http://localhost:3000"
} | ConvertTo-Json -Compress

Write-Host "URL checks ($Iterations iterations)..." -ForegroundColor Yellow
if (Test-Path $redisCli) { & $redisCli -h 127.0.0.1 -p 6379 FLUSHDB | Out-Null }
for ($i = 1; $i -le $Iterations; $i++) {
    $sw = [System.Diagnostics.Stopwatch]::StartNew()
    $null = Invoke-RestMethod -Uri $ChecksUrl -Method POST -Body $urlBody -ContentType "application/json"
    $sw.Stop()
    $urlTimes += $sw.Elapsed.TotalMilliseconds
}

$msgP95 = Get-P95 $messageTimes
$urlP95 = Get-P95 $urlTimes
$msgAvg = ($messageTimes | Measure-Object -Average).Average
$urlAvg = ($urlTimes | Measure-Object -Average).Average

Write-Host ""
Write-Host "Results (local machine):" -ForegroundColor Cyan
Write-Host ("  Message - avg: {0:N0} ms | p95: {1:N0} ms | target under 5000 ms | {2}" -f $msgAvg, $msgP95, $(if ($msgP95 -lt 5000) { "PASS" } else { "FAIL" }))
Write-Host ("  URL     - avg: {0:N0} ms | p95: {1:N0} ms | target under 5000 ms | {2}" -f $urlAvg, $urlP95, $(if ($urlP95 -lt 5000) { "PASS" } else { "FAIL" }))

Write-Host ""
Write-Host "Save this output in docs/ or PHASE1_LOCAL_QA sign-off notes." -ForegroundColor Gray
Write-Host "Screenshot OCR latency: run manually via /check/screenshot - target p95 under 15000 ms." -ForegroundColor Gray
