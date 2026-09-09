# Creates upload keystore for Google Play. Files are gitignored - back them up securely.
# Usage: .\scripts\android-create-keystore.ps1
# Optional: $env:DG_KEYSTORE_PASSWORD and $env:DG_KEY_PASSWORD (defaults key = store)

$ErrorActionPreference = "Stop"
$root = Split-Path $PSScriptRoot -Parent
$keystoreDir = Join-Path $root "android\keystore"
$keystoreFile = Join-Path $keystoreDir "upload.jks"
$propsFile = Join-Path $root "android\keystore.properties"

if (Test-Path $keystoreFile) {
    Write-Host "Keystore already exists: $keystoreFile"
    exit 0
}

$jdkHome = $null
$gradleProps = Join-Path $root "android\gradle.properties"
if (Test-Path $gradleProps) {
    foreach ($line in Get-Content $gradleProps) {
        if ($line -match '^org\.gradle\.java\.home=(.+)$') {
            $jdkHome = $matches[1].Trim() -replace '\\([\\:])', '$1'
            break
        }
    }
}

$keytool = if ($jdkHome -and (Test-Path (Join-Path $jdkHome "bin\keytool.exe"))) {
    Join-Path $jdkHome "bin\keytool.exe"
} else {
    "keytool"
}

New-Item -ItemType Directory -Force -Path $keystoreDir | Out-Null

if ($env:DG_KEYSTORE_PASSWORD) {
    $storePass = $env:DG_KEYSTORE_PASSWORD
} else {
    $storePass = Read-Host "Enter keystore password (min 6 chars, save securely)"
}
$keyPass = if ($env:DG_KEY_PASSWORD) { $env:DG_KEY_PASSWORD } else { $storePass }

$dname = "CN=Digital Guardian, OU=Engineering, O=Digital Fraud Safety, L=India, ST=India, C=IN"

& $keytool -genkeypair -v `
    -keystore $keystoreFile `
    -alias upload `
    -keyalg RSA -keysize 2048 -validity 10000 `
    -storepass $storePass -keypass $keyPass `
    -dname $dname

$content = @"
storeFile=keystore/upload.jks
storePassword=$storePass
keyAlias=upload
keyPassword=$keyPass
"@
[System.IO.File]::WriteAllText($propsFile, $content)

Write-Host ""
Write-Host "Created:"
Write-Host "  $keystoreFile"
Write-Host "  $propsFile"
Write-Host ""
Write-Host "Next: .\scripts\android-bundle-play.ps1"
