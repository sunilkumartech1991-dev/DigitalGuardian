# Minimal zip for Oracle server deploy (web + API + docker only, no Android).
# Usage: .\scripts\zip-for-oracle-deploy.ps1

param(
    [string]$OutFile = "$env:USERPROFILE\Desktop\digitalguardian-deploy.zip"
)

$ErrorActionPreference = "Stop"
$Root = Split-Path $PSScriptRoot -Parent
$Staging = Join-Path $env:TEMP "dg-deploy-$(Get-Date -Format 'yyyyMMddHHmmss')"

Write-Host ""
Write-Host "=== Zip for Oracle deploy (minimal) ===" -ForegroundColor Cyan

New-Item -ItemType Directory -Path $Staging -Force | Out-Null

# Root files needed for docker compose
$rootFiles = @(
    "docker-compose.yml",
    "docker-compose.staging.yml",
    ".env.staging.example",
    "scripts\deploy-on-oracle-vm.sh"
)
foreach ($f in $rootFiles) {
    $src = Join-Path $Root $f
    if (Test-Path $src) {
        $destDir = Join-Path $Staging (Split-Path $f -Parent)
        if ($destDir -and $destDir -ne $Staging) { New-Item -ItemType Directory -Path $destDir -Force | Out-Null }
        Copy-Item $src (Join-Path $Staging $f)
    }
}

# Deploy + docs schema
$dirs = @(
    @{ Src = "deploy"; Dst = "deploy" },
    @{ Src = "docs\architecture"; Dst = "docs\architecture" },
    @{ Src = "backend"; Dst = "backend" },
    @{ Src = "web"; Dst = "web" }
)

$excludeDirs = @("node_modules", ".next", "out", "bin", "obj", ".vs", "TestResults", "tessdata")

foreach ($d in $dirs) {
    $srcPath = Join-Path $Root $d.Src
    $dstPath = Join-Path $Staging $d.Dst
    if (-not (Test-Path $srcPath)) { continue }
    New-Item -ItemType Directory -Path (Split-Path $dstPath -Parent) -Force -ErrorAction SilentlyContinue | Out-Null
    robocopy $srcPath $dstPath /E /XD $excludeDirs /NFL /NDL /NJH /NJS /nc /ns /np | Out-Null
    if ($LASTEXITCODE -ge 8) {
        Remove-Item -Recurse -Force $Staging -ErrorAction SilentlyContinue
        Write-Error "robocopy failed for $($d.Src)"
    }
}

if (Test-Path $OutFile) { Remove-Item $OutFile -Force }

Write-Host "Creating zip..." -ForegroundColor DarkGray
Compress-Archive -Path "$Staging\*" -DestinationPath $OutFile -CompressionLevel Optimal
Remove-Item -Recurse -Force $Staging

$sizeMb = [math]::Round((Get-Item $OutFile).Length / 1MB, 1)
Write-Host ""
Write-Host "Ready: $OutFile ($sizeMb MB)" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "  1. Oracle Console -> Cloud Shell -> Upload -> digitalguardian-deploy.zip" -ForegroundColor White
Write-Host "  2. Cloud Shell:" -ForegroundColor White
Write-Host "     scp -i ~/.ssh/oracle-dg.key ~/digitalguardian-deploy.zip ubuntu@140.245.29.135:~/" -ForegroundColor Yellow
Write-Host "  3. On VM:" -ForegroundColor White
Write-Host "     sudo mkdir -p /opt/digitalguardian && sudo chown ubuntu:ubuntu /opt/digitalguardian" -ForegroundColor Yellow
Write-Host "     unzip -o ~/digitalguardian-deploy.zip -d /opt/digitalguardian" -ForegroundColor Yellow
Write-Host "     cd /opt/digitalguardian && ls docker-compose.yml" -ForegroundColor Yellow
Write-Host ""
