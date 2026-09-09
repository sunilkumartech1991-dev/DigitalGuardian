# Phase 3 family flow — automated API smoke test (local)
# Requires API on http://127.0.0.1:5080 and dev OTP 123456

$ErrorActionPreference = "Stop"
$base = "http://127.0.0.1:5080/api/v1"

Write-Host "`n=== Phase 3 family QA (API) ===" -ForegroundColor Cyan

function Login-Phone($phone) {
    $sendBody = @{ phone = $phone } | ConvertTo-Json
    Invoke-RestMethod -Uri "$base/auth/otp/send" -Method POST -Body $sendBody -ContentType "application/json" | Out-Null
    $verifyBody = @{ phone = $phone; otp = "123456" } | ConvertTo-Json
    $auth = Invoke-RestMethod -Uri "$base/auth/otp/verify" -Method POST -Body $verifyBody -ContentType "application/json"
    return @{ Authorization = "Bearer $($auth.access_token)" }
}

Write-Host "[1/4] Login protector (+919876543210)..." -ForegroundColor Yellow
$protectorHeaders = Login-Phone "+919876543210"

Write-Host "[2/4] Create family invite..." -ForegroundColor Yellow
$inviteBody = @{
    protectedPhone = "+919111111111"
    relationship   = "parent"
    shareBaseUrl   = "digitalguardian:/"
} | ConvertTo-Json
$invite = Invoke-RestMethod -Uri "$base/family/invites" -Method POST -Headers $protectorHeaders -ContentType "application/json" -Body $inviteBody
Write-Host "      token=$($invite.token)" -ForegroundColor Green
Write-Host "      invite_url=$($invite.invite_url)" -ForegroundColor Green

Write-Host "[3/4] Login protected (+919111111111) and accept..." -ForegroundColor Yellow
$protectedHeaders = Login-Phone "+919111111111"
$accept = Invoke-RestMethod -Uri "$base/family/invites/$($invite.token)/accept" -Method POST -Headers $protectedHeaders
Write-Host "      accepted contact id=$($accept.id)" -ForegroundColor Green

Write-Host "[4/4] High-risk check as protected user..." -ForegroundColor Yellow
$checkBody = @{
    checkType    = "message"
    content      = "CBI officer video call arrest unless pay 50000 to this UPI"
    categoryHint = "government_impersonation"
} | ConvertTo-Json
$check = Invoke-RestMethod -Uri "$base/checks" -Method POST -Headers $protectedHeaders -ContentType "application/json" -Body $checkBody
Write-Host "      check_id=$($check.id) risk=$($check.risk_level) score=$($check.risk_score)" -ForegroundColor Green

Write-Host "`n=== Done ===" -ForegroundColor Cyan
Write-Host "Android deep link test:" -ForegroundColor White
Write-Host "  adb shell am start -a android.intent.action.VIEW -d `"digitalguardian://invite/$($invite.token)`"" -ForegroundColor Gray
Write-Host "Expect API log: Family alert (no FCM token) until google-services.json + FCM registered." -ForegroundColor DarkGray
Write-Host ""
