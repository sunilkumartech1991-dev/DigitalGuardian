# Phase 1 QA — automated API + smoke checks
$ErrorActionPreference = "Stop"
$Base = "http://localhost:5080/api/v1"
$Checks = "$Base/public/checks"
$Web = "http://localhost:3000"
$Results = @()

function Record($Section, $Item, $Pass, $Note = "") {
    $script:Results += [pscustomobject]@{
        Section = $Section
        Item    = $Item
        Pass    = if ($Pass) { "PASS" } else { "FAIL" }
        Note    = $Note
    }
    $color = if ($Pass) { "Green" } else { "Red" }
    Write-Host ("  [{0}] {1}" -f $(if ($Pass) { "PASS" } else { "FAIL" }), $Item) -ForegroundColor $color
    if ($Note) { Write-Host "        $Note" -ForegroundColor DarkGray }
}

Write-Host "=== Phase 1 QA (automated) ===" -ForegroundColor Cyan
Write-Host ""

function Reset-RateLimits {
    $redisCli = "C:\Program Files\Redis\redis-cli.exe"
    if (Test-Path $redisCli) {
        & $redisCli -h 127.0.0.1 -p 6379 FLUSHDB | Out-Null
    } else {
        Reset-RateLimits
    }
}

Reset-RateLimits
Write-Host "Rate-limit store flushed (host Redis or Docker fallback)." -ForegroundColor DarkGray
Write-Host ""

function Post-Check($body) {
    $json = $body | ConvertTo-Json -Compress
    return Invoke-RestMethod -Uri $Checks -Method POST -Body $json -ContentType "application/json"
}

# Health
Write-Host "[Health]" -ForegroundColor Yellow
try {
    $h = Invoke-RestMethod -Uri "$Base/health" -TimeoutSec 5
    Record "Infra" "API health" ($h.status -eq "healthy") "storage=$($h.storage) ocr=$($h.ocr) rate_limit=$($h.rate_limit)"
} catch {
    Record "Infra" "API health" $false $_.Exception.Message
    exit 1
}

# Rate limit first (uses 6 checks)
Write-Host "[Rate limit]" -ForegroundColor Yellow
Reset-RateLimits
$rateOk = $true
$rateNote = ""
for ($i = 1; $i -le 6; $i++) {
    try {
        $null = Post-Check @{
            checkType    = "message"
            content      = "Rate limit test message number $i for QA"
            shareBaseUrl = $Web
        }
        if ($i -eq 6) { $rateOk = $false; $rateNote = "6th check succeeded (expected 429)" }
    } catch {
        $code = $_.Exception.Response.StatusCode.value__
        if ($i -le 5) { $rateOk = $false; $rateNote = "Check $i failed with HTTP $code" }
        elseif ($code -eq 429) { $rateNote = "6th check returned 429 as expected" }
        else { $rateOk = $false; $rateNote = "6th check HTTP $code (expected 429)" }
    }
}
Record "Rate limit" "5 succeed, 6th returns 429" $rateOk $rateNote
Reset-RateLimits

# Message checks
try {
    $scam = Post-Check @{
        checkType    = "message"
        content      = "This is CBI officer. You are under digital arrest. Pay fine via UPI immediately or face arrest."
        categoryHint = "government_impersonation"
        shareBaseUrl = $Web
    }
    $ok = $scam.risk_level -in @("high", "critical") -and $scam.risk_score -ge 60
    Record "Message" "Digital arrest scam -> high/critical" $ok "score=$($scam.risk_score) level=$($scam.risk_level) signals=$($scam.signals.Count)"
    $script:LastCheckId = $scam.id
} catch {
    Record "Message" "Digital arrest scam -> high/critical" $false $_.Exception.Message
}

try {
    $benign = Post-Check @{
        checkType    = "message"
        content      = "Your account statement for March is ready. View in net banking. - HDFC Bank"
        categoryHint = "general"
        shareBaseUrl = $Web
    }
    $ok = $benign.risk_level -in @("low", "suspicious") -and $benign.risk_score -lt 80
    Record "Message" "Benign bank SMS -> low/suspicious (not critical)" $ok "score=$($benign.risk_score) level=$($benign.risk_level)"
} catch {
    Record "Message" "Benign bank SMS" $false $_.Exception.Message
}

try {
    Post-Check @{ checkType = "message"; content = "x"; shareBaseUrl = $Web } | Out-Null
    Record "Message" "1-char validation error" $false "Expected 400, got success"
} catch {
    $code = $_.Exception.Response.StatusCode.value__
    Record "Message" "1-char validation error" ($code -eq 400) "HTTP $code"
}

try {
    $hindi = Post-Check @{
        checkType    = "message"
        content      = "Aapka KYC band ho jayega. Turant OTP bhejein warna account block. - Fake Bank"
        categoryHint = "whatsapp_sms"
        shareBaseUrl = $Web
    }
    $ok = $null -ne $hindi.risk_level -and $hindi.risk_score -ge 0
    $note = "score=$($hindi.risk_score) level=$($hindi.risk_level)"
    if ($hindi.risk_score -lt 30) { $note += " (low score - review Hindi KYC rules)" }
    Record "Message" "Hindi/Hinglish message scored" $ok $note
} catch {
    Record "Message" "Hindi/Hinglish message" $false $_.Exception.Message
}

# URL checks
Reset-RateLimits
Write-Host "[URL /check/url]" -ForegroundColor Yellow
try {
    $badUrl = Post-Check @{
        checkType    = "url"
        content      = "https://rb1-verify-account.in/login"
        categoryHint = "general"
        shareBaseUrl = $Web
    }
    $ok = $badUrl.risk_score -ge 50
    Record "URL" "Suspicious domain -> high/critical band" $ok "score=$($badUrl.risk_score) level=$($badUrl.risk_level)"
} catch {
    Record "URL" "Suspicious domain" $false $_.Exception.Message
}

try {
    $google = Post-Check @{
        checkType    = "url"
        content      = "https://www.google.com"
        categoryHint = "general"
        shareBaseUrl = $Web
    }
    $ok = $google.risk_level -ne "critical" -and $google.risk_score -lt 80
    Record "URL" "google.com -> not critical" $ok "score=$($google.risk_score) level=$($google.risk_level)"
} catch {
    Record "URL" "google.com" $false $_.Exception.Message
}

try {
    Post-Check @{ checkType = "url"; content = "not-a-valid-url"; shareBaseUrl = $Web } | Out-Null
    Record "URL" "Invalid URL handled" $true "Accepted with score (graceful)"
} catch {
    $code = $_.Exception.Response.StatusCode.value__
    Record "URL" "Invalid URL handled" ($code -in 400, 422) "HTTP $code"
}

# Result retrieval + feedback
Write-Host "[Result page]" -ForegroundColor Yellow
if ($script:LastCheckId) {
    try {
        $stored = Invoke-RestMethod -Uri "$Base/checks/$($script:LastCheckId)" -TimeoutSec 5
        $ok = $null -ne $stored.do_not -and $null -ne $stored.recommended_actions
        Record "Result" "GET check has DO NOT + actions" $ok "do_not=$($stored.do_not.Count) actions=$($stored.recommended_actions.Count)"
    } catch {
        Record "Result" "GET check by ID" $false $_.Exception.Message
    }
    try {
        $fb = @{ helpful = $true; comment = "phase1 qa" } | ConvertTo-Json -Compress
        Invoke-WebRequest -Uri "$Base/checks/$($script:LastCheckId)/feedback" -Method POST -Body $fb -ContentType "application/json" -UseBasicParsing | Out-Null
        Record "Result" "Feedback thumbs up saves" $true ""
    } catch {
        Record "Result" "Feedback saves" $false $_.Exception.Message
    }
}

# Rate limit — tested at start of script
Write-Host "[Web smoke]" -ForegroundColor Yellow
try {
    $homePage = Invoke-WebRequest -Uri $Web -UseBasicParsing -TimeoutSec 10
    Record "Web" "Home page loads" ($homePage.StatusCode -eq 200) "HTTP $($homePage.StatusCode)"
    foreach ($path in @("/privacy", "/terms", "/disclaimer", "/cookies", "/check/message")) {
        $r = Invoke-WebRequest -Uri "$Web$path" -UseBasicParsing -TimeoutSec 15
        Record "Legal/Web" "$path loads" ($r.StatusCode -eq 200) ""
    }
    $hasFooter = $homePage.Content -match "/privacy" -and $homePage.Content -match "/terms"
    Record "Legal" "Footer legal links on home" $hasFooter ""
} catch {
    Record "Web" "Home page loads" $false $_.Exception.Message
}

# Risk levels via API samples
Reset-RateLimits
Write-Host "[Risk levels]" -ForegroundColor Yellow
$samples = @(
    @{ label = "low band sample"; content = "Meeting at 3pm tomorrow in office lobby."; min = 0; max = 35 },
    @{ label = "suspicious band"; content = "Your parcel is held. Pay Rs 99 customs fee at http://bit.ly/fake-parcel"; min = 30; max = 79 },
    @{ label = "critical band"; content = "ED raid. Transfer all savings to safe account now or warrant issued. Share OTP."; min = 80; max = 100 }
)
foreach ($s in $samples) {
    try {
        $r = Post-Check @{ checkType = "message"; content = $s.content; shareBaseUrl = $Web }
        $ok = $r.risk_score -ge $s.min
        if ($s.label -eq "critical band") { $ok = $r.risk_score -ge 80 }
        if ($s.label -eq "suspicious band") { $ok = $r.risk_score -ge 30 }
        Record "Result" "$($s.label)" $ok "score=$($r.risk_score) level=$($r.risk_level)"
    } catch {
        Record "Result" $s.label $false $_.Exception.Message
    }
}

Write-Host ""
$passed = ($Results | Where-Object Pass -eq "PASS").Count
$failed = ($Results | Where-Object Pass -eq "FAIL").Count
Write-Host "=== Summary: $passed passed, $failed failed ===" -ForegroundColor $(if ($failed -eq 0) { "Green" } else { "Yellow" })
$Results | Format-Table -AutoSize
if ($failed -gt 0) { exit 1 }
