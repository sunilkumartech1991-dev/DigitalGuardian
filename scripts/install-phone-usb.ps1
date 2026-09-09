# One-command phone install when LAN/Wi-Fi does not work.
# Uses USB + adb reverse (phone localhost:5080 -> PC :5080).
#
# BEFORE RUNNING:
#   1. Phone: Settings -> About -> tap Build number 7x -> Developer options ON
#   2. Developer options -> USB debugging ON
#   3. Connect phone to PC with USB cable
#   4. On phone: tap "Allow USB debugging" when prompted
#
# Usage: .\scripts\install-phone-usb.ps1

$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $PSScriptRoot
$adbDir = Join-Path $Root ".tools\platform-tools"
$adb = Join-Path $adbDir "adb.exe"

if (-not (Test-Path $adb)) {
    Write-Host "Downloading Android platform-tools (one-time)..." -ForegroundColor Cyan
    New-Item -ItemType Directory -Force -Path (Join-Path $Root ".tools") | Out-Null
    $zip = Join-Path $env:TEMP "platform-tools.zip"
    Invoke-WebRequest -Uri "https://dl.google.com/android/repository/platform-tools-latest-windows.zip" -OutFile $zip
    Expand-Archive -Path $zip -DestinationPath (Join-Path $Root ".tools") -Force
    Remove-Item $zip -Force
}

# Ensure API is up locally
try {
    $h = Invoke-WebRequest -Uri "http://127.0.0.1:5080/api/v1/health" -UseBasicParsing -TimeoutSec 5
    Write-Host "API OK on PC (localhost:5080)" -ForegroundColor Green
} catch {
    Write-Host "API not running! Start it first in another terminal:" -ForegroundColor Red
    Write-Host "  cd C:\DigitalGuardian\backend" -ForegroundColor Yellow
    Write-Host "  dotnet run --project src/DigitalGuardian.Api --no-launch-profile --urls http://0.0.0.0:5080" -ForegroundColor Yellow
    exit 1
}

Write-Host "`nConnected devices:" -ForegroundColor Cyan
& $adb devices -l
$list = & $adb devices 2>&1 | Out-String
if ($list -notmatch "`tdevice") {
    Write-Host "`nNo phone found." -ForegroundColor Red
    Write-Host "  - Use a DATA USB cable (not charge-only)" -ForegroundColor Yellow
    Write-Host "  - Unlock phone, enable USB debugging, tap Allow" -ForegroundColor Yellow
    Write-Host "  - Try USB mode: File transfer / MTP" -ForegroundColor Yellow
    exit 1
}

& $adb reverse tcp:5080 tcp:5080
Write-Host "`nUSB tunnel: phone 127.0.0.1:5080 -> PC :5080" -ForegroundColor Green

$apk = Join-Path $Root "android\app\build\outputs\apk\usb\debug\app-usb-debug.apk"
if (-not (Test-Path $apk)) {
    Write-Host "Building usbDebug APK..." -ForegroundColor Cyan
    $env:JAVA_HOME = Join-Path $Root ".tools\jdk-21.0.6+7"
    Push-Location (Join-Path $Root "android")
    & .\gradlew.bat assembleUsbDebug --no-daemon -q
    Pop-Location
}

Write-Host "Installing app..." -ForegroundColor Cyan
& $adb install -r $apk
if ($LASTEXITCODE -ne 0) {
    Write-Host "`nInstall failed (often signature mismatch)." -ForegroundColor Red
    Write-Host "Uninstalling old app and retrying..." -ForegroundColor Yellow
    & $adb uninstall in.digitalfraudsafe.guardian | Out-Null
    & $adb install -r $apk
    if ($LASTEXITCODE -ne 0) {
        Write-Host "`nInstall still failed. Check adb devices and try again." -ForegroundColor Red
        exit 1
    }
}

Write-Host ""
Write-Host "SUCCESS" -ForegroundColor Green
Write-Host "  Open Digital Guardian on your phone" -ForegroundColor White
Write-Host "  Login: 9876543210  OTP: 123456" -ForegroundColor White
Write-Host ""
Write-Host "Keep USB connected while testing. Re-run this script if you unplug." -ForegroundColor Yellow
