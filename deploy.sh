#!/usr/bin/env bash
# Deploys the committed code (HEAD) to the Mindaptix server.
# Run it from a machine on the same Tailscale network that has SSH access.
set -euo pipefail

SSH_HOST="${SSH_HOST:-deploy@100.89.18.117}"
cd "$(dirname "$0")"

if [ -n "$(git status --porcelain)" ]; then
  echo "Commit or stash your changes first; only committed code is deployed." >&2
  exit 1
fi

archive="/tmp/punjabispeechtotext-$(git rev-parse --short HEAD).tar"
echo "Uploading $(git log -1 --format='%h %s')"
git archive HEAD | ssh "$SSH_HOST" "cat > '$archive'"

ssh "$SSH_HOST" "ARCHIVE='$archive' bash -s" <<'REMOTE'
set -euo pipefail
APP_DIR="$HOME/Mindaptix Internal Projects/punjabispeechtotext"
PM2_NAME="punjabispeechtotext"
PORT=3009
source "$HOME/.nvm/nvm.sh"

staging="$(mktemp -d)"
trap 'rm -rf "$staging" "$ARCHIVE"' EXIT
tar -xf "$ARCHIVE" -C "$staging"
mkdir -p "$APP_DIR"
rsync -a --delete --exclude node_modules --exclude .next --exclude '.env*' "$staging/" "$APP_DIR/"

cd "$APP_DIR"
npm ci --no-audit --no-fund
npm run build
if pm2 describe "$PM2_NAME" >/dev/null 2>&1; then
  pm2 restart "$PM2_NAME"
else
  pm2 start npm --name "$PM2_NAME" -- start -- -p "$PORT" -H 127.0.0.1
fi
pm2 save

for _ in $(seq 1 15); do
  curl -fsS -o /dev/null "http://127.0.0.1:$PORT/about.html" 2>/dev/null && { echo "Healthy on port $PORT"; exit 0; }
  sleep 1
done
echo "The app did not answer on port $PORT; see: pm2 logs $PM2_NAME" >&2
exit 1
REMOTE
