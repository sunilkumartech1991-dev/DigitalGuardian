# Oracle Cloud — deploy digitalfraudsafe.in (Option A)

Full stack on one **Always Free** VM: website + API + Postgres + Redis + HTTPS.

**Time:** ~2–3 hours first time (mostly waiting on Oracle signup + Docker build).

**Result:**

| URL | Service |
|-----|---------|
| https://www.digitalfraudsafe.in | Website |
| https://digitalfraudsafe.in | Redirects to www |
| https://api.digitalfraudsafe.in | API |

Also see: [GO_LIVE.md](./GO_LIVE.md) for generic VPS steps.

**Complete implementation runbook:** [PRODUCTION_GO_LIVE_IMPLEMENTATION.md](./PRODUCTION_GO_LIVE_IMPLEMENTATION.md)

---

## Part 1 — Create Oracle Cloud account

1. Open [oracle.com/cloud/free](https://www.oracle.com/cloud/free/)
2. Click **Start for free**
3. Fill in details (use a real address; India is supported)
4. **Credit/debit card** required for verification — you are **not charged** if you only use Always Free resources
5. Choose **Home Region:** **India West (Mumbai)** — `ap-mumbai-1` (best latency for `.in` users)
6. Complete email verification

Set a **billing budget alert** at ₹0 or $1:  
**Billing** → **Budgets** → create alert (so you notice accidental paid usage).

---

## Part 2 — Create the VM

### 2a. Quick path (recommended)

Oracle Console → **Compute** → **Instances** → **Create instance**

| Setting | Value |
|---------|-------|
| Name | `digitalguardian` |
| Image | **Ubuntu 22.04** (Canonical) |
| Shape | **Ampere** → `VM.Standard.A1.Flex` → **1 OCPU, 6 GB RAM** (Always Free) |
| Fallback if "Out of host capacity" | `VM.Standard.E2.1.Micro` (AMD, 1 GB — slower but works) |
| Boot volume | 50 GB |
| SSH keys | **Generate a key pair** → download **private key** (`.key` file) — you need this to log in |

**Networking (important):**

- Create new VCN if prompted (defaults are fine)
- Assign a **public IPv4 address** — must be **checked**

Click **Create**. Wait until state is **Running**. Copy the **Public IP** (e.g. `152.67.xxx.xxx`).

### 2b. Open firewall ports (Oracle side)

**Networking** → **Virtual cloud networks** → your VCN → **Security Lists** → Default Security List

Add **Ingress Rules**:

| Source CIDR | Protocol | Dest port | Description |
|-------------|----------|-----------|-------------|
| `0.0.0.0/0` | TCP | 22 | SSH |
| `0.0.0.0/0` | TCP | 80 | HTTP (Let's Encrypt) |
| `0.0.0.0/0` | TCP | 443 | HTTPS |

Without 80 and 443, the website will not load from the internet.

### 2c. If ARM keeps failing ("Out of host capacity")

- Retry every few hours (different times of day)
- Try another **Availability Domain** in Mumbai
- Use **E2.1.Micro** AMD instance temporarily (1 GB RAM — build will be slow; add **2 GB swap** in Part 3)
- Some users succeed after switching to Pay-As-You-Go (still $0 for Always Free resources)

---

## Part 3 — First login (SSH)

### Windows (PowerShell)

Save Oracle’s private key, e.g. `C:\Users\you\.ssh\oracle-dg.key`

```powershell
# Fix key permissions (required once)
icacls C:\Users\you\.ssh\oracle-dg.key /inheritance:r /grant:r "$($env:USERNAME):(R)"

# Connect (replace IP and key path)
ssh -i C:\Users\you\.ssh\oracle-dg.key ubuntu@YOUR_PUBLIC_IP
```

First login: type `yes` when asked about host fingerprint.

### Optional: add swap on 1 GB AMD instance

```bash
sudo fallocate -l 2G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
free -h
```

---

## Part 4 — Install Docker on the server

Run on the VM:

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y docker.io docker-compose-v2 git curl
sudo usermod -aG docker $USER
```

**Log out and SSH back in** (so `docker` group applies):

```bash
exit
# ssh again from Windows
docker --version
docker compose version
```

---

## Part 5 — Copy project to the server

Your PC has the code at `C:\DigitalGuardian`. The server needs it at `/opt/digitalguardian`.

### Option A — Upload from Windows (no GitHub)

On **your Windows PC** (PowerShell):

```powershell
cd C:\DigitalGuardian
.\scripts\upload-to-oracle.ps1 -ServerIp YOUR_PUBLIC_IP -SshKey C:\Users\you\.ssh\oracle-dg.key
```

### Option B — Git clone (if you pushed to GitHub/Cursor)

On the **server**:

```bash
sudo mkdir -p /opt/digitalguardian
sudo chown $USER:$USER /opt/digitalguardian
git clone https://github.com/YOUR_USER/DigitalGuardian.git /opt/digitalguardian
```

---

## Part 6 — DNS (domain registrar)

At whoever sold you **digitalfraudsafe.in**, add **A records**:

| Host / name | Type | Value | TTL |
|-------------|------|-------|-----|
| `@` | A | `YOUR_PUBLIC_IP` | 300 |
| `www` | A | `YOUR_PUBLIC_IP` | 300 |
| `api` | A | `YOUR_PUBLIC_IP` | 300 |

Save and wait **5–30 minutes**.

Check from your PC:

```powershell
nslookup www.digitalfraudsafe.in
nslookup api.digitalfraudsafe.in
```

Both should show your Oracle public IP.

---

## Part 7 — Configure secrets

On the **server**:

```bash
cd /opt/digitalguardian
cp .env.staging.example .env.staging
nano .env.staging
```

Set these (example — use your own random values):

```env
POSTGRES_PASSWORD=DgProd2026!xK9mQ7vL2nP4
AUTH_JWT_SECRET=dg-jwt-secret-min-32-chars-random-string-here
AUTH_DEV_MODE=true
MSG91_AUTH_KEY=
MSG91_TEMPLATE_ID=
```

- **`AUTH_DEV_MODE=true`** — for first launch; OTP is always `123456` (no SMS yet)
- Before public launch: set `AUTH_DEV_MODE=false` and fill MSG91 keys

Save: `Ctrl+O`, Enter, `Ctrl+X`.

---

## Part 8 — Deploy

On the **server**:

```bash
cd /opt/digitalguardian
docker compose -f docker-compose.yml -f docker-compose.staging.yml --env-file .env.staging up -d --build
```

**First build takes 15–25 minutes** (downloads images, builds API + Next.js).

Watch progress:

```bash
docker compose -f docker-compose.yml -f docker-compose.staging.yml logs -f
# Ctrl+C to stop following logs
```

Check all containers are up:

```bash
docker compose -f docker-compose.yml -f docker-compose.staging.yml ps
```

Expected: `dg-postgres`, `dg-redis`, `dg-api`, `dg-web`, `dg-caddy` — all **running**.

Caddy logs (HTTPS certificates):

```bash
docker logs dg-caddy --tail 50
```

---

## Part 9 — Verify live site

From your PC browser:

1. https://www.digitalfraudsafe.in — home page
2. Run a **Message** scam check — get a result
3. https://api.digitalfraudsafe.in/api/v1/health — JSON with `"status":"healthy"`

From server:

```bash
curl -s https://api.digitalfraudsafe.in/api/v1/health
curl -sI https://www.digitalfraudsafe.in | head -3
```

---

## Part 10 — After go-live checklist

| Task | When |
|------|------|
| Set `AUTH_DEV_MODE=false` + MSG91 keys | Before real users |
| Rebuild stack after env change | `docker compose ... up -d --build` |
| Upload Play AAB with `DG_API_URL=https://api.digitalfraudsafe.in/api/v1/` | Android testers |
| Add Firebase `google-services.json` | Crashlytics dogfood |
| Backup `.env.staging` and SSH key | Store offline securely |

---

## Updating the site later

After you change code on your PC, upload again and redeploy:

```powershell
# Windows
.\scripts\upload-to-oracle.ps1 -ServerIp YOUR_IP -SshKey C:\Users\you\.ssh\oracle-dg.key
```

```bash
# Server
cd /opt/digitalguardian
docker compose -f docker-compose.yml -f docker-compose.staging.yml --env-file .env.staging up -d --build
```

---

## Troubleshooting

| Symptom | Fix |
|---------|-----|
| SSH "Connection timed out" | Check Oracle Security List has port 22; VM is Running |
| Site not loading | Security List ports 80/443; DNS propagated? |
| Caddy certificate errors | DNS must point to this IP first; `docker restart dg-caddy` |
| `docker build` killed / OOM | Add swap (Part 3); use A1 6GB instead of E2 Micro |
| API 502 | `docker logs dg-api` — wait for postgres healthy |
| Web 502 | `docker logs dg-web` — rebuild web image |
| Checks work locally on server but not browser | CORS — ensure `Cors__AllowedOrigins` includes your domain |
| OTP not sent | MSG91 keys; or keep `AUTH_DEV_MODE=true` and use OTP `123456` |

---

## Staying on Always Free (avoid charges)

- Do **not** create paid shapes or extra block volumes beyond free limits
- Keep **one** small VM in Mumbai
- Monitor **Billing** → **Cost analysis** (should show $0)
- Budget alert at $1

---

## Quick reference

```bash
# SSH
ssh -i ~/.ssh/oracle-dg.key ubuntu@YOUR_PUBLIC_IP

# Deploy directory
cd /opt/digitalguardian

# Start / rebuild
docker compose -f docker-compose.yml -f docker-compose.staging.yml --env-file .env.staging up -d --build

# Logs
docker compose -f docker-compose.yml -f docker-compose.staging.yml logs -f api
docker logs dg-caddy --tail 30

# Stop everything
docker compose -f docker-compose.yml -f docker-compose.staging.yml down
```
