#!/usr/bin/env bash
set -euo pipefail

PROJECT_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
HOST="127.0.0.1"
PORT="8000"
URL="http://localhost:${PORT}/"

if curl --silent --fail "http://${HOST}:${PORT}/" >/dev/null; then
  echo "Resume Builder is already serving at ${URL}"
  open "${URL}" 2>/dev/null || true
  exit 0
fi

echo "Starting Resume Builder at ${URL}"
cd "${PROJECT_ROOT}"
python3 -m http.server "${PORT}" --bind "${HOST}" &
SERVER_PID=$!

cleanup() {
  kill "${SERVER_PID}" 2>/dev/null || true
}
trap cleanup EXIT INT TERM

for attempt in {1..30}; do
  if curl --silent --fail "http://${HOST}:${PORT}/" >/dev/null; then
    break
  fi
  if ! kill -0 "${SERVER_PID}" 2>/dev/null; then
    echo "The local server failed to start. Check that Python 3 is installed and port ${PORT} is available." >&2
    wait "${SERVER_PID}" || true
    exit 1
  fi
  sleep 0.25
done

if ! curl --silent --fail "http://${HOST}:${PORT}/" >/dev/null; then
  echo "The local server did not become ready at ${URL}" >&2
  exit 1
fi

echo "Resume Builder is ready. Opening browser..."
open "${URL}"
echo "Keep this run configuration running. Stop it in IntelliJ to stop the server."
wait "${SERVER_PID}"
