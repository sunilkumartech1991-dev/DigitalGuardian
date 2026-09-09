# Download Tesseract English trained data for local OCR.
$ErrorActionPreference = "Stop"

$Root = Split-Path -Parent $PSScriptRoot
$TargetDir = Join-Path $Root "backend\tessdata"
$TargetFile = Join-Path $TargetDir "eng.traineddata"
$Url = "https://github.com/tesseract-ocr/tessdata_fast/raw/main/eng.traineddata"

if (Test-Path $TargetFile) {
    Write-Host "Tessdata already present: $TargetFile" -ForegroundColor Green
    exit 0
}

New-Item -ItemType Directory -Force -Path $TargetDir | Out-Null
Write-Host "Downloading eng.traineddata (~4 MB)..." -ForegroundColor Cyan
Invoke-WebRequest -Uri $Url -OutFile $TargetFile
Write-Host "Saved to $TargetFile" -ForegroundColor Green
Write-Host "Restart the API to enable OCR."
