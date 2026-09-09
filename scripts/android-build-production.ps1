# Build production Android app (live API: https://api.digitalfraudsafe.in/api/v1/)
#
# Usage:
#   .\scripts\android-build-production.ps1           # signed release APK (install on phone)
#   .\scripts\android-build-production.ps1 -PlayAab  # Play Store AAB
#   .\scripts\android-build-production.ps1 -Debug    # productionDebug (same API, debuggable)

param(
    [switch]$PlayAab,
    [switch]$Debug
)

$ErrorActionPreference = "Stop"
$root = Split-Path $PSScriptRoot -Parent
$android = Join-Path $root "android"

Push-Location $android
try {
    if ($PlayAab) {
        Write-Host "Building productionRelease AAB for Play Console..." -ForegroundColor Cyan
        & .\gradlew.bat bundleProductionRelease --no-daemon
        if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
        $out = Join-Path $android "app\build\outputs\bundle\productionRelease\app-production-release.aab"
    } elseif ($Debug) {
        Write-Host "Building productionDebug APK (live API, debuggable)..." -ForegroundColor Cyan
        & .\gradlew.bat assembleProductionDebug --no-daemon
        if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
        $out = Join-Path $android "app\build\outputs\apk\production\debug\app-production-debug.apk"
    } else {
        Write-Host "Building productionRelease APK (live API)..." -ForegroundColor Cyan
        & .\gradlew.bat assembleProductionRelease --no-daemon
        if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
        $out = Join-Path $android "app\build\outputs\apk\production\release\app-production-release.apk"
    }

    if (-not (Test-Path $out)) {
        Write-Error "Build finished but output not found: $out"
    }

    Write-Host ""
    Write-Host "API: https://api.digitalfraudsafe.in/api/v1/" -ForegroundColor DarkGray
    Write-Host "Ready:" -ForegroundColor Green
    Write-Host "  $out"
    Write-Host ""
    if (-not $PlayAab) {
        Write-Host "Install on USB-connected phone:" -ForegroundColor Cyan
        Write-Host "  adb install -r `"$out`""
        Write-Host ""
    } else {
        Write-Host "Upload to Play Console > Internal testing > Create release" -ForegroundColor Cyan
        Write-Host ""
    }
} finally {
    Pop-Location
}
