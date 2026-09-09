# Install app when normal Wi-Fi LAN is blocked (router AP isolation).
# Uses Windows Mobile Hotspot — phone talks directly to PC, not via router.
#
# STEPS:
#   1. Settings -> Network -> Mobile hotspot -> ON
#   2. Connect your PHONE to that hotspot (not home Wi-Fi)
#   3. Run this script
#
# Usage: .\scripts\install-phone-hotspot.ps1

$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $PSScriptRoot
$hotspotIp = "192.168.137.1"

try {
    Invoke-WebRequest -Uri "http://127.0.0.1:5080/api/v1/health" -UseBasicParsing -TimeoutSec 5 | Out-Null
    Write-Host "API OK on PC" -ForegroundColor Green
} catch {
    Write-Host "Start API first:" -ForegroundColor Red
    Write-Host "  cd C:\DigitalGuardian\backend" -ForegroundColor Yellow
    Write-Host "  dotnet run --project src/DigitalGuardian.Api --no-launch-profile --urls http://0.0.0.0:5080" -ForegroundColor Yellow
    exit 1
}

$hasHotspot = Get-NetIPAddress -AddressFamily IPv4 -ErrorAction SilentlyContinue |
    Where-Object { $_.IPAddress -eq $hotspotIp }
if (-not $hasHotspot) {
    Write-Host "Mobile hotspot does not look active yet." -ForegroundColor Yellow
    Write-Host "  1. Windows Settings -> Network & internet -> Mobile hotspot -> ON" -ForegroundColor White
    Write-Host "  2. Connect phone to PC hotspot Wi-Fi name" -ForegroundColor White
    Write-Host "  3. Run this script again" -ForegroundColor White
    Write-Host ""
    Write-Host "Building APK anyway (API URL: http://${hotspotIp}:5080)..." -ForegroundColor Cyan
}

# Firewall for hotspot clients
netsh advfirewall firewall add rule name="DG API Hotspot 5080" dir=in action=allow protocol=TCP localport=5080 profile=any enable=yes 2>$null | Out-Null

Write-Host "Building hotspotDebug APK..." -ForegroundColor Cyan
$env:JAVA_HOME = Join-Path $Root ".tools\jdk-21.0.6+7"
Push-Location (Join-Path $Root "android")
& .\gradlew.bat assembleHotspotDebug --no-daemon -q
Pop-Location

$apk = Join-Path $Root "android\app\build\outputs\apk\hotspot\debug\app-hotspot-debug.apk"
if (-not (Test-Path $apk)) { Write-Error "Build failed: $apk not found" }

Write-Host ""
Write-Host "APK ready:" -ForegroundColor Green
Write-Host "  $apk" -ForegroundColor White
Write-Host ""
Write-Host "On phone (connected to PC hotspot):" -ForegroundColor Cyan
Write-Host "  1. Copy APK to phone (USB / WhatsApp / email)" -ForegroundColor White
Write-Host "  2. Install app-hotspot-debug.apk" -ForegroundColor White
Write-Host "  3. Test in Chrome: http://${hotspotIp}:5080/api/v1/health" -ForegroundColor White
Write-Host "  4. Open app — login 9876543210 / OTP 123456" -ForegroundColor White

# Try adb install if phone connected
$adb = Join-Path $Root ".tools\platform-tools\adb.exe"
if (Test-Path $adb) {
    $dev = & $adb devices 2>&1 | Out-String
    if ($dev -match "`tdevice" -and $dev -notmatch "emulator") {
        Write-Host "`nPhone detected via USB — installing..." -ForegroundColor Cyan
        & $adb install -r $apk
    }
}
