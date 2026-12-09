#!/usr/bin/env bash
# Static server on port 8000
cd "$(dirname "$0")/.." || exit 1
echo "Serving on http://localhost:8000"
python3 -m http.server 8000
