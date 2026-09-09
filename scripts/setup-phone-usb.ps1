# Phone dev via USB — bypasses Wi-Fi / firewall (uses adb port reverse).
# 1. Enable Developer options + USB debugging on phone
# 2. Connect USB, accept debugging prompt
# 3. Run this script (installs platform-tools if missing)
# 4. Install app-usb-debug.apk

$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $PSScriptRoot
$adbDir = Join-Path $Root ".tools\platform-tools"
$adb = Join-Path $adbDir "adb.exe"

if (-not (Test-Path $adb)) {
    Write-Host "Downloading Android platform-tools..." -ForegroundColor Cyan
    New-Item -ItemType Directory -Force -Path (Join-Path $Root ".tools") | Out-Null
    $zip = Join-Path $env:TEMP "platform-tools.zip"
    Invoke-WebRequest -Uri "https://dl.google.com/android/repository/platform-tools-latest-windows.zip" -OutFile $zip
    Expand-Archive -Path $zip -DestinationPath (Join-Path $Root ".tools") -Force
    Remove-Item $zip -Force
}

Write-Host "Checking device..." -ForegroundColor Cyan
& $adb devices
$devices = (& $adb devices | Select-String "device$" | Measure-Object).Count
if ($devices -lt 1) {
    Write-Error "No phone detected. Enable USB debugging and reconnect."
}

& $adb reverse tcp:5080 tcp:5080
Write-Host "Port reverse active: phone 127.0.0.1:5080 -> PC :5080" -ForegroundColor Green

Write-Host "Building usbDebug APK..." -ForegroundColor Cyan
$env:JAVA_HOME = "C:\DigitalGuardian\.tools\jdk-21.0.6+7"
Push-Location (Join-Path $Root "android")
& .\gradlew.bat assembleUsbDebug --no-daemon -q
Pop-Location

$apk = Join-Path $Root "android\app\build\outputs\apk\usb\debug\app-usb-debug.apk"
if (Test-Path $apk) {
    Write-Host "Installing..." -ForegroundColor Cyan
    & $adb install -r $apk
    Write-Host "Done. Open Digital Guardian on phone (API via USB)." -ForegroundColor Green
    Write-Host "Ensure API is running: .\scripts\start-phone-api.ps1" -ForegroundColor Yellow
} else {
    Write-Error "APK not found at $apk"
}
