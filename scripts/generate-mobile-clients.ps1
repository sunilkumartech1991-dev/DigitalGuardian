# Generate Kotlin (Android) and Swift (iOS) API clients from OpenAPI spec.
# Requires: Node.js, Java (for openapi-generator-cli)
$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $PSScriptRoot
$Spec = Join-Path $Root "docs\api\openapi.yaml"
$Out = Join-Path $Root "mobile\generated"

if (-not (Test-Path $Spec)) {
    Write-Error "OpenAPI spec not found: $Spec"
}

Write-Host "Generating mobile clients from $Spec ..." -ForegroundColor Cyan
New-Item -ItemType Directory -Force -Path $Out | Out-Null

npx --yes @openapitools/openapi-generator-cli generate `
    -i $Spec `
    -g kotlin `
    -o (Join-Path $Out "kotlin") `
    --additional-properties=library=jvm-retrofit2,packageName=in.digitalguardian.api

npx --yes @openapitools/openapi-generator-cli generate `
    -i $Spec `
    -g swift5 `
    -o (Join-Path $Out "swift") `
    --additional-properties=projectName=DigitalGuardianAPI

Write-Host "Done. Clients written to mobile/generated/" -ForegroundColor Green
