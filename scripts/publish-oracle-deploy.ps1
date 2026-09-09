# Builds digitalguardian-deploy.zip and scripts/cloud-shell-deploy.sh
param(
    [string]$ZipOut = (Join-Path (Split-Path $PSScriptRoot -Parent) "digitalguardian-deploy.zip"),
    [string]$ScriptOut = (Join-Path $PSScriptRoot "cloud-shell-deploy.sh"),
    [string]$SmtpPassword = $env:CONTACT_SMTP_PASSWORD
)

$ErrorActionPreference = "Stop"
& (Join-Path $PSScriptRoot "zip-for-oracle-deploy.ps1") -OutFile $ZipOut

$templatePath = Join-Path $PSScriptRoot "cloud-shell-deploy.template.sh"
if (-not (Test-Path $templatePath)) { Write-Error "Missing template: $templatePath" }

if (-not $SmtpPassword) {
    Write-Warning "CONTACT_SMTP_PASSWORD not set."
    $passBlock = "if ! grep -q '^CONTACT_SMTP_PASSWORD=.\+' .env.staging; then echo ERROR; exit 1; fi"
} else {
    $escaped = $SmtpPassword.Replace("'", "'\''")
    $passBlock = "sed -i 's|^CONTACT_SMTP_PASSWORD=.*|CONTACT_SMTP_PASSWORD=$escaped|' .env.staging"
    $passBlock += "; grep -q '^CONTACT_SMTP_PASSWORD=' .env.staging || echo 'CONTACT_SMTP_PASSWORD=$escaped' >> .env.staging"
}

$b64 = [Convert]::ToBase64String([IO.File]::ReadAllBytes($ZipOut))
$template = [IO.File]::ReadAllText($templatePath)
$script = $template.Replace("__B64_ZIP__", $b64).Replace("__SMTP_PASSWORD_BLOCK__", $passBlock)
$script = $script -replace "`r`n", "`n" -replace "`r", "`n"
$utf8NoBom = New-Object System.Text.UTF8Encoding $false
[IO.File]::WriteAllText($ScriptOut, $script, $utf8NoBom)

$sizeKb = [math]::Round((Get-Item $ScriptOut).Length / 1KB, 0)
Write-Host ""
Write-Host "Ready:" -ForegroundColor Green
Write-Host "  Zip:    $ZipOut"
Write-Host "  Script: $ScriptOut (${sizeKb} KB)"
Write-Host ""
Write-Host "Next: Oracle Console -> Cloud Shell -> Upload cloud-shell-deploy.sh -> bash ~/cloud-shell-deploy.sh" -ForegroundColor Cyan
Write-Host ""
