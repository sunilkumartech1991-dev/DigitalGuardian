# Load test — concurrent public checks (dev/staging only)
# Usage: .\scripts\load-test-checks.ps1 -BaseUrl http://localhost:5080 -Concurrency 50 -Requests 200

param(
    [string]$BaseUrl = "http://localhost:5080",
    [int]$Concurrency = 50,
    [int]$Requests = 200
)

$ErrorActionPreference = "Stop"
$url = "$BaseUrl/api/v1/public/checks"
$body = @{
    checkType = "message"
    content = "CBI digital arrest pay UPI fine immediately"
    categoryHint = "government_impersonation"
    shareBaseUrl = "http://localhost:3000"
} | ConvertTo-Json

Write-Host "Load test: $Requests requests, concurrency $Concurrency -> $url"

$jobs = @()
$sw = [System.Diagnostics.Stopwatch]::StartNew()

for ($i = 0; $i -lt $Requests; $i++) {
    while ((Get-Job -State Running).Count -ge $Concurrency) {
        Receive-Job -Job (Wait-Job -Any) | Out-Null
    }
    $jobs += Start-Job -ScriptBlock {
        param($u, $b)
        try {
            $r = Invoke-WebRequest -Uri $u -Method POST -Body $b -ContentType "application/json" -UseBasicParsing -TimeoutSec 60
            return [pscustomobject]@{ Ok = ($r.StatusCode -eq 201); Code = $r.StatusCode }
        } catch {
            return [pscustomobject]@{ Ok = $false; Code = $_.Exception.Message }
        }
    } -ArgumentList $url, $body
}

$results = $jobs | Wait-Job | Receive-Job
$jobs | Remove-Job -Force
$sw.Stop()

$ok = ($results | Where-Object { $_.Ok }).Count
$fail = $Requests - $ok
$rps = [math]::Round($Requests / $sw.Elapsed.TotalSeconds, 1)

Write-Host ""
Write-Host "Done in $($sw.Elapsed.TotalSeconds)s — $ok OK, $fail failed, ~$rps req/s"
if ($fail -gt 0) { exit 1 }
