# Phase 2 close-out preflight — checks what's done and what you must do manually.
# Usage: .\scripts\phase2-closeout.ps1
#        .\scripts\phase2-closeout.ps1 -RunQa   # also runs phase2-qa-run.ps1 (slow)

param(
    [switch]$RunQa
)

$ErrorActionPreference = "Stop"
$Root = Split-Path $PSScriptRoot -Parent
$Android = Join-Path $Root "android"

function Write-Status($label, [bool]$ok, [string]$detail = "") {
    $icon = if ($ok) { "[OK]" } else { "[--]" }
    $color = if ($ok) { "Green" } else { "Yellow" }
    $line = "$icon $label"
    if ($detail) { $line += " - $detail" }
    Write-Host $line -ForegroundColor $color
}

Write-Host ""
Write-Host "=== Phase 2 close-out preflight ===" -ForegroundColor Cyan
Write-Host ""

# --- Automated / local artifacts ---
$keystore = Test-Path (Join-Path $Android "keystore\upload.jks")
$keystoreProps = Test-Path (Join-Path $Android "keystore.properties")
$googleServices = Test-Path (Join-Path $Android "app\google-services.json")
$aab = Join-Path $Android "app\build\outputs\bundle\productionRelease\app-production-release.aab"
$aabBuilt = Test-Path $aab

Write-Host "Local artifacts" -ForegroundColor Cyan
Write-Status "Upload keystore (upload.jks)" $keystore "run android-create-keystore.ps1 if missing"
Write-Status "keystore.properties" $keystoreProps
Write-Status "google-services.json" $googleServices "download from Firebase Console - see docs/FIREBASE_SETUP.md"
Write-Status "productionRelease AAB built" $aabBuilt $(if ($aabBuilt) { (Get-Item $aab).FullName } else { "run play-release.ps1 or android-bundle-play.ps1" })

# --- API URL in gradle.properties ---
$gradleProps = Join-Path $Android "gradle.properties"
$apiUrl = ""
if (Test-Path $gradleProps) {
    $match = Select-String -Path $gradleProps -Pattern "^DG_API_URL=(.+)$" | Select-Object -First 1
    if ($match) { $apiUrl = $match.Matches[0].Groups[1].Value.Trim() }
}
Write-Host ""
Write-Host "Configuration" -ForegroundColor Cyan
if ($apiUrl) {
    $stagingLive = $apiUrl -match "digitalfraudsafe\.in"
    Write-Status "DG_API_URL set" $true $apiUrl
    Write-Status "Points to staging/production host" $stagingLive "deploy api.digitalfraudsafe.in first (docs/STAGING_DEPLOY.md)"
} else {
    Write-Status "DG_API_URL set" $false "defaults to https://api.digitalfraudsafe.in/api/v1/ in production flavor"
}

# --- Optional QA run ---
if ($RunQa) {
    Write-Host ""
    Write-Host "Running automated QA (backend tests, Android build, web build)..." -ForegroundColor Cyan
    & (Join-Path $PSScriptRoot "phase2-qa-run.ps1")
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
}

# --- Manual gates (cannot automate) ---
Write-Host ""
Write-Host "Manual gates (you)" -ForegroundColor Cyan
$manual = @(
    @{ Id = "2-AND6"; Task = "Upload AAB to Play Internal testing"; Doc = "docs/PLAY_INTERNAL_TESTING.md" },
    @{ Id = "2-AND7"; Task = "7-day dogfood + Crashlytics >= 99% crash-free"; Doc = "docs/FIREBASE_SETUP.md" },
    @{ Id = "Step 4"; Task = "Deploy staging API + MSG91 OTP keys"; Doc = "docs/STAGING_DEPLOY.md" },
    @{ Id = "2-W5"; Task = "Hindi copy native review (top 5 pages)"; Doc = "web/src/messages/hi.json" },
    @{ Id = "2-W7"; Task = "WhatsApp OG share test on result pages"; Doc = "docs/PHASE2_STATUS.md" },
    @{ Id = "2-E5"; Task = "Load test on staging (1000 req)"; Doc = "scripts/load-test-checks.ps1" },
    @{ Id = "Sign-off"; Task = "Fill Product/Eng tables in PHASE_READINESS.md"; Doc = "docs/PHASE_READINESS.md" }
)
foreach ($m in $manual) {
    Write-Host "  [ ] $($m.Id): $($m.Task)" -ForegroundColor White
    Write-Host "      -> $($m.Doc)" -ForegroundColor DarkGray
}

Write-Host ""
Write-Host "Recommended next command:" -ForegroundColor Cyan
if (-not $googleServices) {
    Write-Host "  1. Add android/app/google-services.json (Firebase Console)" -ForegroundColor White
}
if (-not $aabBuilt -and $keystore -and $keystoreProps) {
    Write-Host "  2. .\scripts\play-release.ps1" -ForegroundColor White
} elseif (-not $keystore) {
    Write-Host "  2. .\scripts\android-create-keystore.ps1" -ForegroundColor White
}
Write-Host "  3. .\scripts\phase2-qa-run.ps1  (or phase2-closeout.ps1 -RunQa)" -ForegroundColor White
Write-Host ""
