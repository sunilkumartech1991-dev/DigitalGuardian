# Digital Guardian — Production go-live implementation guide

Complete runbook for deploying **digitalfraudsafe.in** on **Oracle Cloud Always Free** with **GoDaddy DNS**, **Docker Compose**, and **Caddy HTTPS**.

**Last validated:** September 2026 (Oracle VM `140.245.29.135`, Mumbai)

---

## Table of contents

1. [Architecture](#1-architecture)
2. [Prerequisites](#2-prerequisites)
3. [Oracle Cloud — create the VM](#3-oracle-cloud--create-the-vm)
4. [Networking — Security List & NSG](#4-networking--security-list--nsg)
5. [SSH access](#5-ssh-access)
6. [Server setup — Docker & swap](#6-server-setup--docker--swap)
7. [Upload project from Windows](#7-upload-project-from-windows)
8. [Environment secrets](#8-environment-secrets)
9. [Deploy with Docker Compose](#9-deploy-with-docker-compose)
10. [GoDaddy DNS](#10-godaddy-dns)
11. [HTTPS — Caddy & Let's Encrypt](#11-https--caddy--lets-encrypt)
12. [Verification checklist](#12-verification-checklist)
13. [Operations — updates & logs](#13-operations--updates--logs)
14. [Troubleshooting](#14-troubleshooting)
15. [Quick command reference](#15-quick-command-reference)

---

## 1. Architecture

```text
Internet
    │
    ├── www.digitalfraudsafe.in  ──► Caddy :443 ──► dg-web (Next.js :3000)
    ├── digitalfraudsafe.in      ──► Caddy :443 ──► 301 redirect → www
    └── api.digitalfraudsafe.in  ──► Caddy :443 ──► dg-api (.NET :8080)

Oracle VM (140.245.29.135)
    ├── dg-caddy      (ports 80, 443 published)
    ├── dg-web
    ├── dg-api
    ├── dg-postgres
    └── dg-redis
```

| URL | Purpose |
|-----|---------|
| https://www.digitalfraudsafe.in | Public website |
| https://digitalfraudsafe.in | Redirects to www |
| https://api.digitalfraudsafe.in | Backend API |

**Project path on server:** `/opt/digitalguardian`

---

## 2. Prerequisites

| Item | Details |
|------|---------|
| Domain | digitalfraudsafe.in (GoDaddy) |
| Cloud | Oracle Cloud Always Free — region **India West (Mumbai)** |
| Local project | `C:\DigitalGuardian` on Windows |
| SSH key | Private key saved securely (e.g. `D:\ssad\ssh-key-2026-09-06.key`) |
| MSG91 | Optional at launch; use `AUTH_DEV_MODE=true` for testing |

---

## 3. Oracle Cloud — create the VM

### 3.1 Account

1. [oracle.com/cloud/free](https://www.oracle.com/cloud/free/) — sign up (card for verification; stay on Always Free resources).
2. Home region: **ap-mumbai-1** (India West).
3. Set billing budget alert at $1.

### 3.2 Instance settings

**Compute → Instances → Create instance**

| Setting | Recommended | Fallback |
|---------|-------------|----------|
| Name | `digitalguardian` | — |
| OS | **Canonical Ubuntu 22.04** (full, not Minimal) | Ubuntu 22.04 Minimal **aarch64** if ARM shape |
| Shape | **Ampere A1** — 1 OCPU, 6 GB RAM | **VM.Standard.E2.1.Micro** (1 GB) |
| Boot volume | 50 GB | — |
| Public IPv4 | **Assigned** | Required |
| SSH key | Generate or upload — **download private key** | — |

**SSH username:** `ubuntu` (for Ubuntu images)

### 3.3 Record the public IP

Example: `140.245.29.135` — used for GoDaddy A records and SSH.

### 3.4 Attach public IP (if missing)

Instance → Primary VNIC → IPv4 Addresses → Edit → Assign **Public IP**.

---

## 4. Networking — Security List & NSG

Traffic must pass **both** the subnet **Security List** and any attached **Network Security Group (NSG)**.

### 4.1 Security List

**Networking → VCN → Security Lists → Default Security List → Add Ingress Rules**

| Source CIDR | Protocol | Port | Purpose |
|-------------|----------|------|---------|
| 0.0.0.0/0 | TCP | 22 | SSH |
| 0.0.0.0/0 | TCP | 80 | HTTP (ACME + redirect) |
| 0.0.0.0/0 | TCP | 443 | HTTPS |

### 4.2 Network Security Group

If instance VNIC has **ig-quick-action-NSG** (or similar), add the same ingress rules:

| Source type | Source CIDR | Protocol | Port |
|-------------|-------------|----------|------|
| CIDR | 0.0.0.0/0 | TCP | 22, 80, 443 |

Egress: allow `0.0.0.0/0` (all protocols).

### 4.3 Route table

Subnet route table must include:

| Destination | Target |
|-------------|--------|
| 0.0.0.0/0 | Internet Gateway |

Subnet access: **Public Subnet**.

---

## 5. SSH access

### 5.1 From Windows (PowerShell)

```powershell
icacls "D:\ssad\ssh-key-2026-09-06.key" /inheritance:r /grant:r "$($env:USERNAME):(R)"
ssh -i "D:\ssad\ssh-key-2026-09-06.key" ubuntu@140.245.29.135
```

### 5.2 If home network blocks port 22 (Connection timed out)

Oracle Cloud Shell can reach the VM even when home ISP/router blocks SSH.

1. Console → **Cloud Shell** (`>` icon)
2. Upload private key to `~/.ssh/oracle-dg.key`, `chmod 600`
3. Connect:

```bash
ssh -i ~/.ssh/oracle-dg.key ubuntu@140.245.29.135
```

Verify port 22 from Cloud Shell:

```bash
nc -zv 140.245.29.135 22
```

### 5.3 Permission denied (publickey)

- Upload key file via Cloud Shell **Upload** — do not paste into nano (corrupts key).
- Ensure instance was created with the matching public key (`ssh-key-2026-09-06.key.pub`).

---

## 6. Server setup — Docker & swap

Run on the VM after first SSH login.

### 6.1 Install Docker

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y docker.io docker-compose-v2 git curl unzip
sudo systemctl enable --now docker
sudo usermod -aG docker $USER
exit
```

SSH in again, verify:

```bash
docker --version
docker compose version
```

### 6.2 Swap (required on E2.1.Micro — 1 GB RAM)

Docker + Next.js build fails without swap (`Killed` / OOM).

```bash
sudo fallocate -l 2G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
free -h
```

Confirm: `Swap: 2.0Gi`, not `0B`.

---

## 7. Upload project from Windows

No GitHub required — use minimal zip (~0.3 MB).

### 7.1 Create zip on Windows

```powershell
cd C:\DigitalGuardian
.\scripts\zip-for-oracle-deploy.ps1
```

Output: `C:\Users\<you>\Desktop\digitalguardian-deploy.zip`

Includes: `docker-compose.yml`, `docker-compose.staging.yml`, `backend/`, `web/`, `deploy/Caddyfile`, `.env.staging.example`

### 7.2 Upload via Cloud Shell

1. Oracle **Cloud Shell** → **Upload** → select `digitalguardian-deploy.zip`
2. Copy to VM:

```bash
scp -i ~/.ssh/oracle-dg.key ~/digitalguardian-deploy.zip ubuntu@140.245.29.135:~/
```

### 7.3 Unzip on VM

```bash
sudo mkdir -p /opt/digitalguardian
sudo chown ubuntu:ubuntu /opt/digitalguardian
unzip -o ~/digitalguardian-deploy.zip -d /opt/digitalguardian
sudo chown -R ubuntu:ubuntu /opt/digitalguardian
chmod -R u+rwX,go+rX /opt/digitalguardian
cd /opt/digitalguardian
ls docker-compose.yml deploy/Caddyfile
```

**Note:** Windows zip may warn about backslashes — safe to ignore if files extract correctly.

---

## 8. Environment secrets

File: `/opt/digitalguardian/.env.staging` (never commit)

### 8.1 Create without nano (Cloud Shell friendly)

Run line by line on VM:

```bash
cd /opt/digitalguardian
echo 'POSTGRES_PASSWORD=YourStrongDbPassword123!' > .env.staging
echo 'AUTH_JWT_SECRET=at-least-32-random-characters-for-jwt-signing' >> .env.staging
echo 'AUTH_DEV_MODE=true' >> .env.staging
echo 'MSG91_AUTH_KEY=' >> .env.staging
echo 'MSG91_TEMPLATE_ID=' >> .env.staging
cat .env.staging
```

| Variable | Purpose |
|----------|---------|
| POSTGRES_PASSWORD | Database password inside Docker |
| AUTH_JWT_SECRET | JWT signing (min 32 chars) |
| AUTH_DEV_MODE | `true` = OTP always `123456` (no SMS) |
| MSG91_* | Real SMS when `AUTH_DEV_MODE=false` |

**Always** pass `--env-file .env.staging` with docker compose commands.

---

## 9. Deploy with Docker Compose

### 9.1 First deploy (30–60 min on 1 GB VM + swap)

```bash
cd /opt/digitalguardian
docker compose -f docker-compose.yml -f docker-compose.staging.yml --env-file .env.staging up -d --build
```

Stages:
1. Pull postgres, redis, caddy
2. Build **api** (.NET) — ~5–15 min
3. Build **web** (`npm run build`) — **longest** step, 30–60 min with swap

Do not interrupt. If `Killed`, confirm swap is enabled and rerun.

### 9.2 Check containers

```bash
docker compose -f docker-compose.yml -f docker-compose.staging.yml --env-file .env.staging ps
docker ps
```

Expected **5 running**:

| Container | Role |
|-----------|------|
| dg-postgres | Database |
| dg-redis | Rate limit / OTP |
| dg-api | .NET API |
| dg-web | Next.js |
| dg-caddy | HTTPS reverse proxy |

### 9.3 Internal health checks

API is **not** on host port 8080 in staging — test via Caddy Host header or public URL:

```bash
curl -s http://127.0.0.1/api/v1/health -H "Host: api.digitalfraudsafe.in"
curl -sI http://127.0.0.1 -H "Host: www.digitalfraudsafe.in" | head -3
```

---

## 10. GoDaddy DNS

**DNS → Manage DNS** for digitalfraudsafe.in

### 10.1 A records (all → Oracle public IP)

| Type | Name | Value | TTL |
|------|------|-------|-----|
| A | @ | 140.245.29.135 | 600 |
| A | www | 140.245.29.135 | 600 |
| A | api | 140.245.29.135 | 600 |

### 10.2 Disable conflicting GoDaddy features

- **Domain Forwarding** → OFF (separate from DNS; causes ACME 403 from GoDaddy IPs)
- Remove **Parked** / Website Builder defaults
- Prefer **A records** over CNAME for www

### 10.3 Verify (Windows)

```powershell
nslookup digitalfraudsafe.in
nslookup www.digitalfraudsafe.in
nslookup api.digitalfraudsafe.in
```

All must return **140.245.29.135**.

Global check: [dnschecker.org](https://dnschecker.org)

**Important:** Configure DNS **before** or **soon after** deploy, then reset Caddy certificates (Section 11).

---

## 11. HTTPS — Caddy & Let's Encrypt

Caddy config: `deploy/Caddyfile`

- Obtains Let's Encrypt certificates automatically on ports 80/443
- HTTP → HTTPS redirect (308)

### 11.1 Reset certificates after DNS is correct

If certs failed earlier (wrong GoDaddy IP / NXDOMAIN), clear Caddy storage:

```bash
cd /opt/digitalguardian
docker compose -f docker-compose.yml -f docker-compose.staging.yml --env-file .env.staging down
docker volume rm digitalguardian_caddy_data digitalguardian_caddy_config
docker compose -f docker-compose.yml -f docker-compose.staging.yml --env-file .env.staging up -d
sleep 30
docker logs dg-caddy --tail 30
```

Look for: **`certificate obtained successfully`**

### 11.2 Success signals

```bash
curl -sI http://www.digitalfraudsafe.in | head -3
# HTTP/1.1 308 Permanent Redirect
# Location: https://www.digitalfraudsafe.in/

curl -sI https://www.digitalfraudsafe.in | head -3
# HTTP/2 200

curl -s https://api.digitalfraudsafe.in/api/v1/health
# {"status":"healthy","phase":"2",...}
```

---

## 12. Verification checklist

| # | Check | Expected |
|---|-------|----------|
| 1 | `docker ps` | 5 containers Up |
| 2 | `free -h` | Swap ≥ 2G |
| 3 | nslookup www / api / @ | 140.245.29.135 |
| 4 | http://www.digitalfraudsafe.in | 308 → https |
| 5 | https://www.digitalfraudsafe.in | Home page loads |
| 6 | https://api.digitalfraudsafe.in/api/v1/health | JSON healthy |
| 7 | Run a Message check on web | Result page |
| 8 | Login OTP (AUTH_DEV_MODE=true) | OTP `123456` |

---

## 13. Operations — updates & logs

### 13.1 View logs

```bash
cd /opt/digitalguardian
docker compose -f docker-compose.yml -f docker-compose.staging.yml --env-file .env.staging logs -f --tail 50
docker logs dg-caddy --tail 30
docker logs dg-api --tail 30
docker logs dg-web --tail 30
```

### 13.2 Restart stack

```bash
cd /opt/digitalguardian
docker compose -f docker-compose.yml -f docker-compose.staging.yml --env-file .env.staging restart
```

### 13.3 Update after code changes (Windows → server)

```powershell
cd C:\DigitalGuardian
.\scripts\zip-for-oracle-deploy.ps1
# Upload zip via Cloud Shell → scp to VM → unzip to /opt/digitalguardian
```

On VM:

```bash
cd /opt/digitalguardian
docker compose -f docker-compose.yml -f docker-compose.staging.yml --env-file .env.staging up -d --build
```

### 13.4 Enable real SMS (production OTP)

1. Get MSG91 AuthKey + TemplateId
2. Edit `.env.staging`: `AUTH_DEV_MODE=false`, set MSG91 keys
3. Redeploy: `docker compose ... up -d`

### 13.5 Android app

In `android/gradle.properties` on dev machine:

```properties
DG_API_URL=https://api.digitalfraudsafe.in/api/v1/
```

Rebuild: `.\scripts\play-release.ps1`

---

## 14. Troubleshooting

| Symptom | Cause | Fix |
|---------|-------|-----|
| SSH timeout from PC | ISP blocks port 22 | Use Cloud Shell SSH or mobile hotspot |
| Connection closed by port 22 | VM hung / OOM | Reboot instance in Oracle Console |
| Permission denied (publickey) | Wrong/corrupted key | Upload `.key` via Cloud Shell Upload |
| docker build Killed | No swap on 1 GB RAM | Add 2G swap, rebuild |
| No containers after build | Build failed / down | `docker ps -a`, check logs, rerun `up -d --build` |
| AUTH_JWT_SECRET error | Missing `--env-file` | Always use `--env-file .env.staging` |
| unzip Permission denied | /opt owned by root | `sudo chown ubuntu:ubuntu /opt/digitalguardian` |
| curl localhost:8080 empty | API not published on host | Use Host header or public API URL |
| ACME 403 from 3.x / 15.x IP | GoDaddy forwarding / wrong DNS | Turn off forwarding; A records only |
| ACME NXDOMAIN for api | api A record missing | Add api A record, wait, reset Caddy volumes |
| Browser blank, nslookup OK | Caddy cert not issued | Reset caddy volumes, `up -d`, check logs |
| nano Ctrl+O opens file dialog | Browser steals shortcut | Use `echo` lines to create `.env.staging` |

---

## 15. Quick command reference

### Windows

```powershell
ssh -i "D:\ssad\ssh-key-2026-09-06.key" ubuntu@140.245.29.135
cd C:\DigitalGuardian
.\scripts\zip-for-oracle-deploy.ps1
nslookup www.digitalfraudsafe.in
```

### Cloud Shell

```bash
ssh -i ~/.ssh/oracle-dg.key ubuntu@140.245.29.135
scp -i ~/.ssh/oracle-dg.key ~/digitalguardian-deploy.zip ubuntu@140.245.29.135:~/
nc -zv 140.245.29.135 22
```

### VM — daily

```bash
cd /opt/digitalguardian
docker compose -f docker-compose.yml -f docker-compose.staging.yml --env-file .env.staging ps
docker compose -f docker-compose.yml -f docker-compose.staging.yml --env-file .env.staging logs --tail 50
curl -s https://api.digitalfraudsafe.in/api/v1/health
```

### VM — full redeploy

```bash
cd /opt/digitalguardian
docker compose -f docker-compose.yml -f docker-compose.staging.yml --env-file .env.staging down
docker compose -f docker-compose.yml -f docker-compose.staging.yml --env-file .env.staging up -d --build
```

---

## Related docs & scripts

| File | Purpose |
|------|---------|
| docs/ORACLE_CLOUD_DEPLOY.md | Oracle-specific deploy overview |
| docs/GO_LIVE.md | Generic go-live guide |
| docs/STAGING_DEPLOY.md | Staging architecture |
| docs/PLAY_INTERNAL_TESTING.md | Play Store AAB |
| docs/FIREBASE_SETUP.md | Crashlytics / FCM |
| scripts/zip-for-oracle-deploy.ps1 | Create deploy zip from Windows |
| scripts/upload-to-oracle.ps1 | SCP upload (needs port 22 from PC) |
| scripts/go-live-preflight.ps1 | Local preflight checks |
| deploy/Caddyfile | HTTPS routing |
| docker-compose.staging.yml | Production stack overrides |

---

## Post go-live (Phase 2 close-out)

- [ ] Set `AUTH_DEV_MODE=false` + MSG91 for real OTP
- [ ] Configure contact form SMTP — [CONTACT_EMAIL_SETUP.md](./CONTACT_EMAIL_SETUP.md)
- [ ] Add Firebase `google-services.json` + Play internal testing
- [ ] Set `DG_API_URL` in Android production flavor
- [ ] 7-day Crashlytics dogfood
- [ ] Sign-off in `docs/PHASE_READINESS.md`

---

*Document maintained for the Digital Guardian project — Oracle Cloud + GoDaddy implementation path.*
