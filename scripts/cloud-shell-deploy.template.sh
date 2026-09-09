#!/usr/bin/env bash
# Run from Oracle Cloud Shell after publish-oracle-deploy.ps1 generates this file.
set -euo pipefail
VM=ubuntu@140.245.29.135
KEY=~/.ssh/oracle-dg.key

echo "=== Decoding deploy zip ==="
base64 -d <<'B64EOF' > ~/digitalguardian-deploy.zip
__B64_ZIP__
B64EOF

echo "=== Copy to VM ==="
test -f "$KEY" || { echo "Upload SSH key to $KEY (chmod 600)"; exit 1; }
chmod 600 "$KEY"
scp -i "$KEY" -o StrictHostKeyChecking=accept-new ~/digitalguardian-deploy.zip "${VM}:~/"

echo "=== Deploy on VM ==="
ssh -i "$KEY" "$VM" 'bash -s' <<'REMOTE'
set -euo pipefail
APP=/opt/digitalguardian
sudo mkdir -p "$APP" && sudo chown ubuntu:ubuntu "$APP"
unzip -o ~/digitalguardian-deploy.zip -d "$APP"
cd "$APP"
if [ ! -f .env.staging ]; then cp .env.staging.example .env.staging; fi
for kv in \
  CONTACT_SMTP_HOST=smtpout.secureserver.net \
  CONTACT_SMTP_PORT=587 \
  CONTACT_SMTP_USE_SSL=true \
  CONTACT_SMTP_USERNAME=support@digitalfraudsafe.in; do
  k="${kv%%=*}"
  if grep -q "^${k}=" .env.staging; then
    sed -i "s|^${k}=.*|${kv}|" .env.staging
  else
    echo "${kv}" >> .env.staging
  fi
done
__SMTP_PASSWORD_BLOCK__
echo "=== Docker build (30-60 min on 1 GB RAM) ==="
docker compose -f docker-compose.yml -f docker-compose.staging.yml --env-file .env.staging up -d --build
docker compose -f docker-compose.yml -f docker-compose.staging.yml --env-file .env.staging ps
curl -sf https://api.digitalfraudsafe.in/api/v1/health || true
echo
curl -sf -X POST https://api.digitalfraudsafe.in/api/v1/public/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Deploy Test","email":"sunilaryan991@gmail.com","subject":"General inquiry","message":"Production deploy test."}' || true
echo
REMOTE
echo "=== Done ==="
