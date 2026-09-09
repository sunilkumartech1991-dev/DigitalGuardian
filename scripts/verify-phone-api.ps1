# Shows exactly which API URLs work where. Run anytime.
$ErrorActionPreference = "SilentlyContinue"

Write-Host ""
Write-Host "=== Digital Guardian API - connectivity check ===" -ForegroundColor Cyan
Write-Host ""

try {
    $health = Invoke-RestMethod -Uri "http://127.0.0.1:5080/api/v1/health" -TimeoutSec 5
    Write-Host "[OK]  API on this PC:  http://127.0.0.1:5080/api/v1/health" -ForegroundColor Green
    Write-Host "      status=$($health.status)" -ForegroundColor DarkGreen
} catch {
    Write-Host "[!!]  API NOT running on this PC" -ForegroundColor Red
    Write-Host "      Start it:" -ForegroundColor Yellow
    Write-Host "        cd C:\DigitalGuardian\backend" -ForegroundColor White
    Write-Host "        dotnet run --project src/DigitalGuardian.Api --no-launch-profile --urls http://0.0.0.0:5080" -ForegroundColor White
    exit 1
}

Write-Host ""
Write-Host "Your PC network addresses:" -ForegroundColor Cyan
Get-NetIPAddress -AddressFamily IPv4 |
    Where-Object { $_.IPAddress -notlike "127.*" -and $_.IPAddress -notlike "169.254.*" } |
    ForEach-Object {
        Write-Host "  $($_.IPAddress)  ($($_.InterfaceAlias))"
    }

$hotspot = Get-NetIPAddress -AddressFamily IPv4 -ErrorAction SilentlyContinue |
    Where-Object { $_.IPAddress -eq "192.168.137.1" }
Write-Host ""
if ($hotspot) {
    Write-Host "[OK]  Mobile hotspot is ON (192.168.137.1)" -ForegroundColor Green
    Write-Host "      Test on PHONE only: http://192.168.137.1:5080/api/v1/health" -ForegroundColor Yellow
} else {
    Write-Host "[--]  Mobile hotspot is OFF - 192.168.137.1 does not exist yet" -ForegroundColor DarkYellow
    Write-Host "      Turn on: Settings -> Network -> Mobile hotspot" -ForegroundColor White
    Write-Host "      Do NOT test 192.168.137.1 on this PC - use 127.0.0.1 instead" -ForegroundColor DarkGray
}

Write-Host ""
Write-Host "=== What to use ===" -ForegroundColor Cyan
Write-Host "  This PC browser:  http://127.0.0.1:5080/api/v1/health" -ForegroundColor White
Write-Host "  This PC web:      http://localhost:3000" -ForegroundColor White
Write-Host "  Phone: USB install ->  .\scripts\install-phone-usb.ps1" -ForegroundColor Green
Write-Host ""
