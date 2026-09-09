# Verification script — all 10 safety tools with scam + benign examples
$base = "http://localhost:5080/api/v1/public/checks"

$cases = @(
    @{ Tool = "message"; Body = @{ checkType = "message"; content = "Your account will be blocked in 24 hours. Click to verify immediately."; categoryHint = "general" } },
    @{ Tool = "message-benign"; Body = @{ checkType = "message"; content = "Your account statement for July is now available in your bank app."; categoryHint = "general" } },
    @{ Tool = "whatsapp"; Body = @{ checkType = "message"; content = "WhatsApp KYC update required — your account will be suspended."; categoryHint = "whatsapp_sms" } },
    @{ Tool = "government-notice"; Body = @{ checkType = "message"; content = "This is CBI officer. You are under digital arrest. Pay fine via UPI."; categoryHint = "government_impersonation" } },
    @{ Tool = "phone"; Body = @{ checkType = "phone"; content = "+92XXXXXXXXXX"; categoryHint = "general" } },
    @{ Tool = "phone-india"; Body = @{ checkType = "phone"; content = "+91 9876543210"; categoryHint = "general" } },
    @{ Tool = "url"; Body = @{ checkType = "url"; content = "https://rb1-verify-account.in"; categoryHint = "general" } },
    @{ Tool = "url-benign"; Body = @{ checkType = "url"; content = "https://www.google.com"; categoryHint = "general" } },
    @{ Tool = "payment"; Body = @{ checkType = "payment"; payment = @{ upiId = "verify@paytm"; context = "Unknown VPA asking for verification payment" }; categoryHint = "upi_payment" } },
    @{ Tool = "screenshot"; Body = @{ checkType = "message"; content = "CBI digital arrest — pay Rs 50000 immediately via UPI"; categoryHint = "general" } },
    @{ Tool = "qr"; Body = @{ checkType = "url"; content = "https://secure-upi-pay.net/fake"; categoryHint = "general" } },
    @{ Tool = "investment"; Body = @{ checkType = "message"; content = "Guaranteed 20% monthly returns on crypto. Deposit now."; categoryHint = "investment" } },
    @{ Tool = "job"; Body = @{ checkType = "message"; content = "Pay Rs 5000 registration for WFH data entry job."; categoryHint = "job" } }
)

foreach ($c in $cases) {
    $json = $c.Body | ConvertTo-Json -Depth 5 -Compress
    try {
        $r = Invoke-RestMethod -Uri $base -Method POST -Body $json -ContentType "application/json"
        Write-Output ("{0}| score={1} level={2} category={3} signals={4}" -f $c.Tool, $r.risk_score, $r.risk_level, $r.scam_category, ($r.detected_signals -join "; "))
    } catch {
        Write-Output ("{0}| ERROR: {1}" -f $c.Tool, $_.Exception.Message)
    }
}
