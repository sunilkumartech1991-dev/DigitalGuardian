# Phase 3 family alert QA (local)

Run with API on `http://localhost:5080`, dev OTP `123456`.

## 1. Create invite (protector)

```powershell
# Login protector
$body = @{ phone = "+919876543210"; otp = "123456" } | ConvertTo-Json
$auth = Invoke-RestMethod -Uri "http://localhost:5080/api/v1/auth/otp/verify" -Method POST -Body $body -ContentType "application/json"
$headers = @{ Authorization = "Bearer $($auth.access_token)" }

# Create invite for second phone
$invite = Invoke-RestMethod -Uri "http://localhost:5080/api/v1/family/invites" -Method POST -Headers $headers -ContentType "application/json" -Body (@{
  protectedPhone = "+919111111111"
  relationship = "parent"
  shareBaseUrl = "http://localhost:3000"
} | ConvertTo-Json)
$invite | Format-List
```

## 2. Accept invite (protected)

Log in as `+919111111111` with OTP `123456`, then:

```powershell
Invoke-RestMethod -Uri "http://localhost:5080/api/v1/family/invites/$($invite.token)/accept" -Method POST -Headers $headersProtected
```

## 3. Trigger alert

As protected user, POST a government impersonation message check. Expect API log:

`Family alert sent to protector …` or `Family alert (no FCM token)` if protector has not registered FCM.

## 4. Privacy check

Alert body must **not** contain the checked message text. Hindi locale on protector account should yield Hindi alert copy.

## Android manual

1. Profile → Family protection → create invite / accept invite
2. High-risk check on protected account
3. Protector device: notification when FCM configured; else check API logs
