# Phase 3 family flow — production API smoke test
# Usage:
#   $env:PHASE3_API_BASE = "https://api.digitalfraudsafe.in/api/v1"
#   $env:PHASE3_OTP = "123456"   # only if AUTH_DEV_MODE=true on server
#   .\scripts\phase3-production-qa.ps1

param(
    [string]$Base = $(if ($env:PHASE3_API_BASE) { $env:PHASE3_API_BASE } else { "https://api.digitalfraudsafe.in/api/v1" }),
    [string]$Otp = $(if ($env:PHASE3_OTP) { $env:PHASE3_OTP } else { "123456" }),
    [string]$ProtectorPhone = "+919876543210",
    [string]$ProtectedPhone = "+919111111111"
)

$ErrorActionPreference = "Stop"

Write-Host "`n=== Phase 3 production QA ===" -ForegroundColor Cyan
Write-Host "API: $Base" -ForegroundColor DarkGray

function Login-Phone($phone) {
    $sendBody = @{ phone = $phone } | ConvertTo-Json
    Invoke-RestMethod -Uri "$Base/auth/otp/send" -Method POST -Body $sendBody -ContentType "application/json" | Out-Null
    $verifyBody = @{ phone = $phone; otp = $Otp } | ConvertTo-Json
    try {
        $auth = Invoke-RestMethod -Uri "$Base/auth/otp/verify" -Method POST -Body $verifyBody -ContentType "application/json"
        return @{ Authorization = "Bearer $($auth.access_token)" }
    } catch {
        Write-Error "Login failed for $phone. If AUTH_DEV_MODE=false on server, set PHASE3_OTP to the real SMS code."
    }
}

Write-Host "[1/5] Health..." -ForegroundColor Yellow
$health = Invoke-RestMethod -Uri ($Base -replace '/api/v1$', '')/api/v1/health -TimeoutSec 15
Write-Host "      phase=$($health.phase)" -ForegroundColor Green

Write-Host "[2/5] Login protector..." -ForegroundColor Yellow
$protectorHeaders = Login-Phone $ProtectorPhone

Write-Host "[3/5] Create invite..." -ForegroundColor Yellow
$inviteBody = @{
    protectedPhone = $ProtectedPhone
    relationship   = "parent"
    shareBaseUrl   = "https://www.digitalfraudsafe.in"
} | ConvertTo-Json
$invite = Invoke-RestMethod -Uri "$Base/family/invites" -Method POST -Headers $protectorHeaders -ContentType "application/json" -Body $inviteBody
Write-Host "      $($invite.invite_url)" -ForegroundColor Green

Write-Host "[4/5] Accept as protected user..." -ForegroundColor Yellow
$protectedHeaders = Login-Phone $ProtectedPhone
$accept = Invoke-RestMethod -Uri "$Base/family/invites/$($invite.token)/accept" -Method POST -Headers $protectedHeaders
Write-Host "      contact id=$($accept.id)" -ForegroundColor Green

Write-Host "[5/5] High-risk check..." -ForegroundColor Yellow
$checkBody = @{
    checkType    = "message"
    content      = "CBI officer video call arrest unless pay 50000 UPI immediately"
    categoryHint = "government_impersonation"
} | ConvertTo-Json
$check = Invoke-RestMethod -Uri "$Base/checks" -Method POST -Headers $protectedHeaders -ContentType "application/json" -Body $checkBody
Write-Host "      risk=$($check.risk_level) score=$($check.risk_score)" -ForegroundColor Green

Write-Host "`n=== Done ===" -ForegroundColor Cyan
Write-Host "Protector should get FCM push if google-services.json + Firebase Admin are configured." -ForegroundColor DarkGray
Write-Host ""
