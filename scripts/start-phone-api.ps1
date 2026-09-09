# Start API for physical phone testing on same Wi-Fi.
# Run PowerShell as Administrator if firewall rules fail.
# Usage: .\scripts\start-phone-api.ps1

$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $PSScriptRoot

# Firewall — allow inbound 5080 on all profiles
$ruleName = "Digital Guardian API 5080"
if (-not (Get-NetFirewallRule -DisplayName $ruleName -ErrorAction SilentlyContinue)) {
    New-NetFirewallRule -DisplayName $ruleName -Direction Inbound -Protocol TCP -LocalPort 5080 -Action Allow -Profile Any | Out-Null
} else {
    Set-NetFirewallRule -DisplayName $ruleName -Enabled True -Profile Any -Action Allow | Out-Null
}

# Prefer Private network on Wi-Fi (helps Windows allow LAN traffic)
try {
    Set-NetConnectionProfile -InterfaceAlias "WiFi" -NetworkCategory Private -ErrorAction SilentlyContinue
} catch { }

# Stop anything on 5080
& "$PSScriptRoot\stop-local.ps1" -ApiOnly | Out-Null
Start-Sleep -Seconds 2

# Show PC IP for phone
$ip = (Get-NetIPAddress -AddressFamily IPv4 -InterfaceAlias "WiFi" -ErrorAction SilentlyContinue).IPAddress
if (-not $ip) {
    $ip = (Get-NetIPAddress -AddressFamily IPv4 | Where-Object { $_.IPAddress -like "192.168.*" } | Select-Object -First 1).IPAddress
}

Write-Host ""
Write-Host "Starting API on all interfaces (0.0.0.0:5080)..." -ForegroundColor Cyan
Write-Host "Phone test URL: http://${ip}:5080/api/v1/health" -ForegroundColor Green
Write-Host "Login on app: 9876543210 / OTP 123456" -ForegroundColor Yellow
Write-Host ""

Set-Location "$Root\backend"
$env:ASPNETCORE_ENVIRONMENT = "Development"
dotnet run --project src/DigitalGuardian.Api --no-launch-profile --urls "http://0.0.0.0:5080"
