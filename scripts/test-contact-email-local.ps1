# Local smoke test for contact form email (GoDaddy SMTP).
# Does NOT store passwords in files — set env var first:
#
#   $env:CONTACT_SMTP_PASSWORD = "your-mailbox-password"
#   .\scripts\test-contact-email-local.ps1
#
# Optional:
#   $env:CONTACT_TEST_TO = "you@gmail.com"   # receives welcome auto-reply

param(
    [string]$ApiUrl = "http://127.0.0.1:5080",
    [string]$TestEmail = $env:CONTACT_TEST_TO
)

$ErrorActionPreference = "Stop"
$Root = Split-Path $PSScriptRoot -Parent

if (-not $env:CONTACT_SMTP_PASSWORD) {
    Write-Error "Set CONTACT_SMTP_PASSWORD first (GoDaddy mailbox password for support@digitalfraudsafe.in)"
}

if (-not $TestEmail) {
    Write-Error "Set CONTACT_TEST_TO to your personal email (receives welcome auto-reply), e.g. `$env:CONTACT_TEST_TO = 'you@gmail.com'"
}

$apiProject = Join-Path $Root "backend\src\DigitalGuardian.Api\DigitalGuardian.Api.csproj"
if (-not (Test-Path $apiProject)) { Write-Error "API project not found" }

Write-Host ""
Write-Host "=== Contact email local test ===" -ForegroundColor Cyan
Write-Host "API: $ApiUrl" -ForegroundColor DarkGray
Write-Host "Test sender email (auto-reply to): $TestEmail" -ForegroundColor DarkGray
Write-Host ""

$env:ConnectionStrings__Postgres = ""
$env:ConnectionStrings__Redis = ""
# GoDaddy (Microsoft 365 or Workspace): use smtpout.secureserver.net — not smtp.office365.com unless SMTP AUTH is enabled there.
$env:ContactEmail__SmtpHost = if ($env:CONTACT_SMTP_HOST) { $env:CONTACT_SMTP_HOST } else { "smtpout.secureserver.net" }
$env:ContactEmail__SmtpPort = "587"
$env:ContactEmail__UseSsl = "true"
$env:ContactEmail__Username = "support@digitalfraudsafe.in"
$env:ContactEmail__Password = $env:CONTACT_SMTP_PASSWORD
$env:ContactEmail__FromAddress = "support@digitalfraudsafe.in"
$env:ContactEmail__ToAddress = "support@digitalfraudsafe.in"
$env:ASPNETCORE_ENVIRONMENT = "Development"
$env:ASPNETCORE_URLS = "http://127.0.0.1:5080"

Write-Host "Starting API..." -ForegroundColor Cyan
$proc = Start-Process -FilePath "dotnet" `
    -ArgumentList "run", "--project", $apiProject, "--no-launch-profile" `
    -WorkingDirectory (Join-Path $Root "backend") `
    -PassThru -NoNewWindow `
    -RedirectStandardOutput (Join-Path $env:TEMP "dg-api-contact-test-out.log") `
    -RedirectStandardError (Join-Path $env:TEMP "dg-api-contact-test-err.log")

try {
    $ready = $false
    for ($i = 0; $i -lt 60; $i++) {
        Start-Sleep -Seconds 2
        try {
            $health = Invoke-RestMethod -Uri "$ApiUrl/api/v1/health" -TimeoutSec 3
            if ($health.status) { $ready = $true; break }
        } catch { }
        if ($proc.HasExited) {
            Write-Host "API exited early. stderr:" -ForegroundColor Red
            Get-Content (Join-Path $env:TEMP "dg-api-contact-test-err.log") -Tail 30
            exit 1
        }
    }

    if (-not $ready) {
        Write-Error "API did not become ready within 120s"
    }

    Write-Host "API healthy. Sending test contact..." -ForegroundColor Cyan

    $body = @{
        name    = "Local Test User"
        email   = $TestEmail
        subject = "General inquiry"
        message = "Local contact email test from test-contact-email-local.ps1 at $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')."
    } | ConvertTo-Json

    $response = Invoke-RestMethod -Method Post -Uri "$ApiUrl/api/v1/public/contact" `
        -ContentType "application/json" -Body $body

    Write-Host ""
    Write-Host "SUCCESS: $($response.message)" -ForegroundColor Green
    Write-Host ""
    Write-Host "Check inboxes:" -ForegroundColor Cyan
    Write-Host "  1. support@digitalfraudsafe.in — incoming submission" -ForegroundColor White
    Write-Host "  2. $TestEmail — welcome auto-reply" -ForegroundColor White
    Write-Host ""
}
catch {
    Write-Host ""
    Write-Host "FAILED: $_" -ForegroundColor Red
    if (Test-Path (Join-Path $env:TEMP "dg-api-contact-test-err.log")) {
        Write-Host "--- API log (tail) ---" -ForegroundColor DarkGray
        Get-Content (Join-Path $env:TEMP "dg-api-contact-test-err.log") -Tail 20
    }
    exit 1
}
finally {
    if (-not $proc.HasExited) {
        Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue
    }
}
