#!/bin/sh
set -eu

PKG_FILE="/app/package.json"
LOCK_FILE="/app/package-lock.json"
NODE_MODULES_DIR="/app/node_modules"
STAMP_FILE="${NODE_MODULES_DIR}/.deps.sha256"

if [ ! -f "$PKG_FILE" ] || [ ! -f "$LOCK_FILE" ]; then
  echo "[dev-entrypoint] ERROR: package.json or package-lock.json not found in /app." >&2
  exit 1
fi

CURRENT_HASH="$(sha256sum "$PKG_FILE" "$LOCK_FILE")"
STORED_HASH="$(cat "$STAMP_FILE" 2>/dev/null || true)"

if [ ! -d "$NODE_MODULES_DIR" ] \
  || [ -z "$(ls -A "$NODE_MODULES_DIR" 2>/dev/null)" ] \
  || [ "$CURRENT_HASH" != "$STORED_HASH" ]; then
  echo "[dev-entrypoint] Dependencies changed or missing; syncing with npm ci..."
  npm ci
  printf '%s\n' "$CURRENT_HASH" > "$STAMP_FILE"
  echo "[dev-entrypoint] Dependencies synced."
fi

exec docker-entrypoint.sh "$@"
