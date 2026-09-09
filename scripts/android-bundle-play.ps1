# Builds a signed AAB for Google Play Internal testing (production flavor).
# Requires: android/keystore.properties + android/keystore/upload.jks
# Usage: .\scripts\android-bundle-play.ps1

$ErrorActionPreference = "Stop"
$root = Split-Path $PSScriptRoot -Parent
$android = Join-Path $root "android"
$propsFile = Join-Path $android "keystore.properties"
$keystoreFile = Join-Path $android "keystore\upload.jks"

if (-not (Test-Path $propsFile)) {
    Write-Error "Missing $propsFile — run .\scripts\android-create-keystore.ps1 first"
}
if (-not (Test-Path $keystoreFile)) {
    Write-Error "Missing $keystoreFile — run .\scripts\android-create-keystore.ps1 first"
}

Push-Location $android
try {
    Write-Host "Building production release AAB..."
    & .\gradlew.bat bundleProductionRelease --no-daemon
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

    $aab = Join-Path $android "app\build\outputs\bundle\productionRelease\app-production-release.aab"
    if (Test-Path $aab) {
        Write-Host ""
        Write-Host "AAB ready for Play Console upload:"
        Write-Host "  $aab"
        Write-Host ""
        Write-Host "Play Console: Release > Testing > Internal testing > Create release > Upload"
    } else {
        Write-Error "Build finished but AAB not found at expected path."
    }
} finally {
    Pop-Location
}
