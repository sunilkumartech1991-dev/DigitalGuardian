# Upload project folder to Oracle Cloud VM (excludes heavy build artifacts).
# Usage:
#   .\scripts\upload-to-oracle.ps1 -ServerIp 152.67.x.x -SshKey C:\Users\you\.ssh\oracle-dg.key
#   .\scripts\upload-to-oracle.ps1 -ServerIp 152.67.x.x -SshKey C:\Users\you\.ssh\oracle-dg.key -User ubuntu

param(
    [Parameter(Mandatory = $true)]
    [string]$ServerIp,

    [Parameter(Mandatory = $true)]
    [string]$SshKey,

    [string]$User = "ubuntu",
    [string]$RemotePath = "/opt/digitalguardian"
)

$ErrorActionPreference = "Stop"
$Root = Split-Path $PSScriptRoot -Parent

if (-not (Test-Path $SshKey)) {
    Write-Error "SSH key not found: $SshKey"
}

$ssh = Get-Command ssh -ErrorAction SilentlyContinue
$scp = Get-Command scp -ErrorAction SilentlyContinue
if (-not $ssh -or -not $scp) {
    Write-Error "OpenSSH required. Settings -> Apps -> Optional features -> OpenSSH Client"
}

Write-Host ""
Write-Host "=== Upload Digital Guardian to Oracle VM ===" -ForegroundColor Cyan
Write-Host "Server: ${User}@${ServerIp}:${RemotePath}" -ForegroundColor White
Write-Host ""

# Ensure remote directory exists
ssh -i $SshKey -o StrictHostKeyChecking=accept-new "${User}@${ServerIp}" "sudo mkdir -p $RemotePath && sudo chown ${User}:${User} $RemotePath"

$staging = Join-Path $env:TEMP "dg-upload-$(Get-Date -Format 'yyyyMMddHHmmss')"
New-Item -ItemType Directory -Path $staging -Force | Out-Null

Write-Host "Staging copy (excluding node_modules, builds)..." -ForegroundColor DarkGray

$excludeDirs = @(
    "node_modules", ".next", "out", "bin", "obj", ".vs", ".git",
    "android\build", "android\.gradle", "android\app\build",
    "android\keystore", ".tools", "TestResults"
)

robocopy $Root $staging /E /XD $excludeDirs /NFL /NDL /NJH /NJS /nc /ns /np | Out-Null
if ($LASTEXITCODE -ge 8) {
    Remove-Item -Recurse -Force $staging -ErrorAction SilentlyContinue
    Write-Error "robocopy failed with exit code $LASTEXITCODE"
}

Write-Host "Uploading to server (may take several minutes)..." -ForegroundColor Cyan
scp -i $SshKey -r "$staging\*" "${User}@${ServerIp}:${RemotePath}/"

Remove-Item -Recurse -Force $staging -ErrorAction SilentlyContinue

Write-Host ""
Write-Host "Upload complete." -ForegroundColor Green
Write-Host ""
Write-Host "Next on the server:" -ForegroundColor Cyan
Write-Host "  ssh -i `"$SshKey`" ${User}@${ServerIp}" -ForegroundColor White
Write-Host "  cd $RemotePath" -ForegroundColor White
Write-Host "  cp .env.staging.example .env.staging && nano .env.staging" -ForegroundColor White
Write-Host "  docker compose -f docker-compose.yml -f docker-compose.staging.yml --env-file .env.staging up -d --build" -ForegroundColor White
Write-Host ""
Write-Host "Full guide: docs/ORACLE_CLOUD_DEPLOY.md" -ForegroundColor DarkGray
Write-Host ""
