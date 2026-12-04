#!/usr/bin/env bash
# scripts/cdn-image.sh <local-path> [custom-id]
# Uploads a local image to Cloudflare Images and prints the resulting CDN URL.
set -euo pipefail

if [ "$#" -lt 1 ]; then
  printf 'ERROR: Usage: %s <local-path> [custom-id]\n' "$0"
  exit 1
fi

FILE="$1"
ID="${2:-}"

if [ ! -f "$FILE" ]; then
  printf 'ERROR: File not found: %s\n' "$FILE"
  exit 1
fi

if ! command -v jq >/dev/null 2>&1; then
  printf 'ERROR: jq is required but not installed\n'
  exit 1
fi

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "${SCRIPT_DIR}/.." && pwd)"

read_env_var() {
  local key="$1"
  local file line val
  for file in "${ROOT_DIR}/.env.local" "${ROOT_DIR}/.env"; do
    if [ -f "$file" ]; then
      line=$(grep -E "^${key}=" "$file" | tail -n 1 || true)
      if [ -n "$line" ]; then
        val="${line#*=}"
        val="${val%$'\r'}"
        # Strip matching surrounding single or double quotes
        if [[ "$val" =~ ^\"(.*)\"$ ]]; then
          val="${BASH_REMATCH[1]}"
        elif [[ "$val" =~ ^\'(.*)\'$ ]]; then
          val="${BASH_REMATCH[1]}"
        fi
        printf '%s' "$val"
        return 0
      fi
    fi
  done
  return 1
}

CF_ACCOUNT_ID="${CF_ACCOUNT_ID:-$(read_env_var CF_ACCOUNT_ID || true)}"
CF_ACCOUNT_ID="${CF_ACCOUNT_ID:-6bc6fd6a9c6b14d140929275fa7745b4}"
CF_IMAGES_TOKEN="${CF_IMAGES_TOKEN:-$(read_env_var CF_IMAGES_TOKEN || true)}"

if [ -z "$CF_IMAGES_TOKEN" ]; then
  printf 'ERROR: CF_IMAGES_TOKEN is not set (add it to .env.local or export it)\n'
  exit 1
fi

ARGS=(-F "file=@${FILE}")
if [ -n "$ID" ]; then
  ARGS+=(-F "id=${ID}")
fi

RESPONSE=$(curl -sS -X POST \
  "https://api.cloudflare.com/client/v4/accounts/${CF_ACCOUNT_ID}/images/v1" \
  -H "Authorization: Bearer ${CF_IMAGES_TOKEN}" \
  "${ARGS[@]}")

SUCCESS=$(printf '%s' "$RESPONSE" | jq -r '.success // false' 2>/dev/null || printf 'false')
if [ "$SUCCESS" = "true" ]; then
  URL=$(printf '%s' "$RESPONSE" | jq -r '.result.variants[0] // empty')
  if [ -z "$URL" ]; then
    printf 'ERROR: Upload succeeded but no variant URL was returned\n'
    exit 1
  fi
  printf '%s\n' "$URL"
else
  ERR_MSG=$(printf '%s' "$RESPONSE" | jq -r '.errors[0].message // "Unknown Cloudflare API error"' 2>/dev/null || printf 'Invalid response from Cloudflare API')
  printf 'ERROR: %s\n' "$ERR_MSG"
  exit 1
fi
