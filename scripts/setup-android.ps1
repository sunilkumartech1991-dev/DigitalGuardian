# Digital Guardian — Android dev setup helper
param(
    [switch]$CreateAvdHint,
    [switch]$Build
)

$ErrorActionPreference = "Stop"
$root = Split-Path $PSScriptRoot -Parent
$android = Join-Path $root "android"
$sdk = Join-Path $env:LOCALAPPDATA "Android\Sdk"
$studio = "${env:ProgramFiles}\Android\Android Studio\bin\studio64.exe"

Write-Host "=== Digital Guardian Android setup ===" -ForegroundColor Cyan

if (-not (Test-Path $studio)) {
    Write-Warning "Android Studio not found at $studio"
} else {
    Write-Host "Android Studio: OK"
}

if (-not (Test-Path $sdk)) {
    Write-Warning "Android SDK not found at $sdk"
    Write-Host "Complete Android Studio first-run setup (Standard install), then re-run this script."
    exit 1
}
Write-Host "Android SDK: $sdk"

$localProps = Join-Path $android "local.properties"
$sdkEscaped = $sdk -replace '\\', '\\'
"sdk.dir=$sdkEscaped" | Set-Content -Path $localProps -Encoding UTF8
Write-Host "Wrote $localProps"

# API health
try {
    $health = Invoke-RestMethod -Uri "http://localhost:5080/api/v1/health" -TimeoutSec 5
    Write-Host "API: $($health.status) (phase $($health.phase))"
} catch {
    Write-Warning "API not running on :5080. Run: .\scripts\dev.ps1 -LaunchApps"
}

if ($CreateAvdHint) {
    Write-Host ""
    Write-Host "Create an emulator in Android Studio:" -ForegroundColor Yellow
    Write-Host "  Device Manager -> Create Device -> Pixel 6 -> API 34 or 35 -> Finish"
}

if ($Build) {
    Push-Location $android
    & .\gradlew.bat assembleDebug
    Pop-Location
}

Write-Host ""
Write-Host "Open project: $android" -ForegroundColor Green
Write-Host "Dev login: phone 9876543210, OTP 123456"
