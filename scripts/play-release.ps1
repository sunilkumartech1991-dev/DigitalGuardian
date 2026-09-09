# Play internal release - preflight, build AAB, print upload checklist.
# Usage: .\scripts\play-release.ps1

$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $PSScriptRoot
$Android = Join-Path $Root "android"
$Aab = Join-Path $Android "app\build\outputs\bundle\productionRelease\app-production-release.aab"
$Keystore = Join-Path $Android "keystore\upload.jks"
$KeystoreProps = Join-Path $Android "keystore.properties"
$GoogleServices = Join-Path $Android "app\google-services.json"

Write-Host ""
Write-Host "=== Digital Guardian - Play internal release ===" -ForegroundColor Cyan
Write-Host ""

$issues = @()
if (-not (Test-Path $Keystore)) { $issues += "Missing upload keystore - run scripts\android-create-keystore.ps1" }
if (-not (Test-Path $KeystoreProps)) { $issues += "Missing keystore.properties" }

if (-not (Test-Path $GoogleServices)) {
    Write-Host "[WARN] google-services.json not found - Crashlytics inactive until added" -ForegroundColor Yellow
    Write-Host "       See docs/FIREBASE_SETUP.md" -ForegroundColor DarkYellow
}

if ($issues.Count -gt 0) {
    foreach ($i in $issues) { Write-Host "[!!] $i" -ForegroundColor Red }
    exit 1
}

Write-Host "Building productionRelease AAB..." -ForegroundColor Cyan
$env:JAVA_HOME = Join-Path $Root ".tools\jdk-21.0.6+7"
Push-Location $Android
& .\gradlew.bat bundleProductionRelease --no-daemon
$code = $LASTEXITCODE
Pop-Location
if ($code -ne 0) { exit $code }

if (-not (Test-Path $Aab)) { Write-Error "AAB not found at $Aab" }

$sizeMb = [math]::Round((Get-Item $Aab).Length / 1MB, 1)
Write-Host ""
Write-Host "AAB ready (${sizeMb} MB):" -ForegroundColor Green
Write-Host "  $Aab" -ForegroundColor White
Write-Host ""
Write-Host "Play Console steps:" -ForegroundColor Cyan
Write-Host "  1. https://play.google.com/console" -ForegroundColor White
Write-Host "  2. Testing -> Internal testing -> Create release" -ForegroundColor White
Write-Host "  3. Upload the AAB above (v0.3.0 / versionCode 4)" -ForegroundColor White
Write-Host "  4. Add testers and share opt-in link" -ForegroundColor White
Write-Host ""
Write-Host "Guides: docs/PLAY_INTERNAL_TESTING.md, docs/FIREBASE_SETUP.md" -ForegroundColor DarkGray
Write-Host ""
