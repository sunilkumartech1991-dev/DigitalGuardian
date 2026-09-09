#!/usr/bin/env bash
# Run ON the Oracle VM after uploading digitalguardian-deploy.zip to ~/
# Usage:
#   bash ~/deploy-on-oracle-vm.sh
# Or from project after unzip:
#   cd /opt/digitalguardian && bash scripts/deploy-on-oracle-vm.sh

set -euo pipefail

APP_DIR="/opt/digitalguardian"
ZIP="${HOME}/digitalguardian-deploy.zip"
ENV_FILE="${APP_DIR}/.env.staging"

echo "=== Digital Guardian — redeploy ==="

if [[ -f "$ZIP" ]]; then
  echo "Unzipping $ZIP -> $APP_DIR"
  sudo mkdir -p "$APP_DIR"
  sudo chown -R ubuntu:ubuntu "$APP_DIR"
  unzip -o "$ZIP" -d "$APP_DIR"
fi

cd "$APP_DIR"

if [[ ! -f docker-compose.yml ]]; then
  echo "ERROR: $APP_DIR/docker-compose.yml not found"
  exit 1
fi

if [[ ! -f "$ENV_FILE" ]]; then
  echo "Creating $ENV_FILE from example — set secrets before continuing!"
  cp .env.staging.example "$ENV_FILE"
fi

# Ensure contact SMTP vars (GoDaddy smtpout)
ensure_env() {
  local key="$1"
  local value="$2"
  if grep -q "^${key}=" "$ENV_FILE" 2>/dev/null; then
    sed -i "s|^${key}=.*|${key}=${value}|" "$ENV_FILE"
  else
    echo "${key}=${value}" >> "$ENV_FILE"
  fi
}

ensure_env "CONTACT_SMTP_HOST" "smtpout.secureserver.net"
ensure_env "CONTACT_SMTP_PORT" "587"
ensure_env "CONTACT_SMTP_USE_SSL" "true"
ensure_env "CONTACT_SMTP_USERNAME" "support@digitalfraudsafe.in"

if ! grep -q "^CONTACT_SMTP_PASSWORD=.\+" "$ENV_FILE" 2>/dev/null; then
  echo ""
  echo "WARNING: CONTACT_SMTP_PASSWORD is empty in $ENV_FILE"
  echo "Add it: nano $ENV_FILE"
  echo ""
fi

echo "Building and starting stack (this may take 30–60 min on 1 GB RAM)..."
docker compose -f docker-compose.yml -f docker-compose.staging.yml --env-file "$ENV_FILE" up -d --build

echo ""
echo "Container status:"
docker compose -f docker-compose.yml -f docker-compose.staging.yml --env-file "$ENV_FILE" ps

echo ""
echo "Health check:"
curl -sf "https://api.digitalfraudsafe.in/api/v1/health" | head -c 500 || echo "(health check failed — wait for build to finish)"
echo ""

echo "Contact endpoint test:"
curl -sf -X POST "https://api.digitalfraudsafe.in/api/v1/public/contact" \
  -H "Content-Type: application/json" \
  -d '{"name":"Deploy Test","email":"sunilaryan991@gmail.com","subject":"General inquiry","message":"Post-deploy contact test."}' \
  | head -c 500 || echo "(contact test failed — check api logs)"
echo ""
echo "Done."
