# Phase 2 QA - automated checks (code + build verification)
# Usage: .\scripts\phase2-qa-run.ps1

$ErrorActionPreference = "Stop"
$root = Split-Path $PSScriptRoot -Parent
$failures = @()

function Resolve-JavaHome {
    $candidates = @(
        (Join-Path $root ".tools\jdk-21.0.6+7"),
        "$env:ProgramFiles\Android\Android Studio\jbr",
        "$env:LOCALAPPDATA\Programs\Android Studio\jbr"
    )
    foreach ($path in $candidates) {
        if (Test-Path (Join-Path $path "bin\java.exe")) { return $path }
    }
    if ($env:JAVA_HOME -and (Test-Path (Join-Path $env:JAVA_HOME "bin\java.exe"))) { return $env:JAVA_HOME }
    return $null
}

$javaHome = Resolve-JavaHome
if ($javaHome) {
    $env:JAVA_HOME = $javaHome
    Write-Host "Using JAVA_HOME: $javaHome" -ForegroundColor DarkGray
} else {
    Write-Host "WARN: JAVA_HOME not found - Android build step may fail" -ForegroundColor Yellow
}

function Test-Step($name, [scriptblock]$block) {
    Write-Host "`n== $name ==" -ForegroundColor Cyan
    try {
        & $block
        if ($LASTEXITCODE -ne 0 -and $null -ne $LASTEXITCODE) { throw "Exit code $LASTEXITCODE" }
        Write-Host "PASS: $name" -ForegroundColor Green
    } catch {
        Write-Host "FAIL: $name - $_" -ForegroundColor Red
        $script:failures += $name
    }
}

Test-Step "Backend unit + integration tests" {
    Push-Location (Join-Path $root "backend")
    dotnet test 2>&1 | Out-Host
    Pop-Location
}

Test-Step "Android emulator debug build" {
    if (-not $javaHome) { throw "JAVA_HOME not configured" }
    Push-Location (Join-Path $root "android")
    .\gradlew.bat assembleEmulatorDebug --no-daemon -q
    Pop-Location
}

Test-Step "Web TypeScript build" {
    Push-Location (Join-Path $root "web")
    $prev = $ErrorActionPreference
    $ErrorActionPreference = "Continue"
    try {
        if (-not (Test-Path "node_modules")) { npm ci 2>&1 | Out-Host }
        npm run build 2>&1 | Out-Host
        if ($LASTEXITCODE -ne 0) { throw "npm run build exit code $LASTEXITCODE" }
    } finally {
        $ErrorActionPreference = $prev
    }
    Pop-Location
}

Test-Step "OWASP .NET vulnerable packages" {
    Push-Location (Join-Path $root "backend")
    $out = dotnet list package --vulnerable 2>&1 | Out-String
    Write-Host $out
    if ($out -match "has the following vulnerable") { throw "Vulnerable NuGet packages found" }
    Pop-Location
}

Test-Step "npm audit (high+)" {
    Push-Location (Join-Path $root "web")
    $prev = $ErrorActionPreference
    $ErrorActionPreference = "Continue"
    try {
        npm audit --audit-level=high 2>&1 | Out-Host
        if ($LASTEXITCODE -ne 0) { throw "npm audit exit code $LASTEXITCODE" }
    } finally {
        $ErrorActionPreference = $prev
    }
    Pop-Location
}

Write-Host ""
if ($failures.Count -eq 0) {
    Write-Host "Phase 2 automated QA: ALL PASSED" -ForegroundColor Green
    exit 0
} else {
    Write-Host "Phase 2 automated QA: $($failures.Count) failure(s): $($failures -join ', ')" -ForegroundColor Red
    exit 1
}
